import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowUp, Check, Copy, RotateCcw, Sparkles, Square, Trash2 } from "lucide-react";
import Orb from "./Orb.jsx";
import { Markdown } from "../lib/markdown.jsx";
import { ChatError, MAX_MESSAGE_LENGTH, checkHealth, sendChatMessage } from "../lib/api.js";
import { profile, suggestions } from "../data/profile.js";

const STORAGE_KEY = "souvik-ai-chat-v1";
const uid = () => Math.random().toString(36).slice(2, 10);

const WELCOME = {
  id: "welcome",
  role: "assistant",
  content: `Hi! I'm **${profile.first}'s AI representative**. Ask me anything about his projects, skills, education or whether he'd be a good fit for your team. I'll answer honestly, straight from his profile.`,
  static: true,
};

function loadHistory() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) return saved.filter((m) => m.role !== "error");
  } catch {
    /* ignore */
  }
  return [WELCOME];
}

/** Reveals text progressively so non-streamed answers still feel alive. */
function useTypewriter(text, enabled, onTick) {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setCount(text.length);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(text.length);
      return;
    }
    const duration = Math.min(2200, 350 + text.length * 7);
    const start = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2);
      setCount(Math.ceil(eased * text.length));
      onTick?.();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, enabled]);
  return [text.slice(0, count), count >= text.length];
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          /* clipboard blocked */
        }
      }}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
      aria-label="Copy answer"
    >
      {done ? <Check className="size-3 text-aqua" /> : <Copy className="size-3" />}
      {done ? "Copied" : "Copy"}
    </button>
  );
}

function AssistantMessage({ msg, animate, onTick }) {
  const [shown, finished] = useTypewriter(msg.content, animate, onTick);
  return (
    <div className="group flex gap-3">
      <Orb size="size-8" className="mt-0.5" />
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          <span className="text-violet-300/90">{profile.first}.ai</span>
          {msg.time && <span>· {msg.time}</span>}
        </div>
        <div className="text-[15px] leading-[1.7] text-zinc-300">
          <Markdown text={shown} />
          {!finished && <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-blink bg-violet-300" />}
        </div>
        {finished && !msg.static && (
          <div className="mt-1.5 -ml-1.5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
            <CopyButton text={msg.content} />
          </div>
        )}
      </div>
    </div>
  );
}

function UserMessage({ msg }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-violet-500/90 to-indigo-600/90 px-4 py-2.5 text-[15px] leading-relaxed text-white shadow-[0_8px_30px_-8px_rgba(139,92,246,0.6)]">
        <p className="whitespace-pre-wrap break-words">{msg.content}</p>
      </div>
    </div>
  );
}

function ErrorMessage({ msg, onRetry }) {
  const rate = msg.kind === "rate";
  return (
    <div className="flex gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-amber-400/30 bg-amber-400/10">
        <AlertTriangle className="size-4 text-amber-300" />
      </span>
      <div className="flex-1 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-100/90">
        <p>{msg.content}</p>
        {rate ? (
          <p className="mt-1.5 text-xs text-amber-100/60">
            Meanwhile, reach Souvik directly at{" "}
            <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        ) : (
          msg.retry && (
            <button
              type="button"
              onClick={() => onRetry(msg.retry)}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-300/25 px-2.5 py-1 text-xs font-medium text-amber-100 transition hover:bg-amber-300/10"
            >
              <RotateCcw className="size-3" /> Try again
            </button>
          )
        )}
      </div>
    </div>
  );
}

function Thinking() {
  const phrases = ["Reading Souvik's profile", "Checking his projects", "Composing an honest answer"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % phrases.length), 1400);
    return () => clearInterval(t);
  }, [phrases.length]);
  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <Orb size="size-8" thinking />
      <div className="flex items-center gap-3 rounded-full border border-white/5 bg-white/[0.03] px-3.5 py-2">
        <span className="flex gap-1">
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              className="size-1.5 rounded-full bg-violet-300"
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
            />
          ))}
        </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="font-mono text-[11px] text-zinc-400"
          >
            {phrases[i]}…
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Chat({ ref }) {
  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("checking"); // checking | online | offline
  const [animateId, setAnimateId] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    const ctrl = new AbortController();
    checkHealth(ctrl.signal).then((ok) => !ctrl.signal.aborted && setStatus(ok ? "online" : "offline"));
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.filter((m) => m.role !== "error")));
  }, [messages]);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  // keep pinned to bottom while typewriter grows the message
  const onTick = useCallback(() => {
    const el = scrollRef.current;
    if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 140) el.scrollTop = el.scrollHeight;
  }, []);

  // auto-grow textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }, [input]);

  const send = useCallback(
    async (text) => {
      const question = (text ?? "").trim();
      if (!question || loading) return;
      if (question.length > MAX_MESSAGE_LENGTH) return;

      // earlier real turns (not the static welcome, not errors) give the AI context for follow-ups
      const history = messages
        .filter((m) => (m.role === "user" || m.role === "assistant") && !m.static)
        .map(({ role, content }) => ({ role, content }));
      setMessages((m) => [...m.filter((x) => x.role !== "error"), { id: uid(), role: "user", content: question }]);
      setInput("");
      setLoading(true);
      const ctrl = new AbortController();
      abortRef.current = ctrl;

      try {
        const { content } = await sendChatMessage(question, history, ctrl.signal);
        const id = uid();
        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setAnimateId(id);
        setMessages((m) => [...m, { id, role: "assistant", content, time }]);
        setStatus("online");
      } catch (err) {
        if (err?.name === "AbortError") return;
        const kind = err instanceof ChatError ? err.kind : "server";
        if (kind === "network") setStatus("offline");
        setMessages((m) => [
          ...m,
          { id: uid(), role: "error", kind, content: err.message || "Something went wrong.", retry: question },
        ]);
      } finally {
        if (abortRef.current === ctrl) abortRef.current = null;
        setLoading(false);
      }
    },
    [loading, messages],
  );

  const retry = useCallback(
    (question) => {
      // drop the failed user bubble so it doesn't duplicate
      setMessages((m) => {
        const copy = m.filter((x) => x.role !== "error");
        const last = copy[copy.length - 1];
        return last?.role === "user" && last.content === question ? copy.slice(0, -1) : copy;
      });
      setTimeout(() => send(question), 0);
    },
    [send],
  );

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const clear = () => {
    stop();
    setAnimateId(null);
    setMessages([WELCOME]);
    inputRef.current?.focus();
  };

  useImperativeHandle(ref, () => ({
    ask: (q) => {
      send(q);
    },
    focus: () => inputRef.current?.focus({ preventScroll: true }),
  }));

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  const remaining = MAX_MESSAGE_LENGTH - input.length;
  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const freshSuggestions = suggestions.filter((s) => !asked.has(s));
  const onlyWelcome = messages.length === 1;

  const statusUi = {
    checking: { dot: "bg-zinc-400", text: "Connecting" },
    online: { dot: "bg-emerald-400", text: "Online" },
    offline: { dot: "bg-rose-400", text: "Offline" },
  }[status];

  return (
    <div className="gradient-border relative flex h-[min(680px,calc(100svh-7rem))] min-h-[520px] flex-col overflow-hidden rounded-[28px] bg-ink-900/80 shadow-[0_40px_120px_-30px_rgba(124,58,237,0.45)] backdrop-blur-xl">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3.5 sm:px-5">
        <Orb size="size-10" thinking={loading} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-[15px] font-semibold text-white">{profile.first}'s AI Representative</h2>
            <Sparkles className="size-3.5 shrink-0 text-violet-300" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
            <span className="relative flex size-1.5">
              {status === "online" && (
                <span className={`absolute inline-flex size-full animate-ping rounded-full ${statusUi.dot} opacity-70`} />
              )}
              <span className={`relative inline-flex size-1.5 rounded-full ${statusUi.dot}`} />
            </span>
            {loading ? "Thinking…" : statusUi.text}
            <span className="hidden text-zinc-600 sm:inline">· answers from his verified profile</span>
          </div>
        </div>
        <button
          type="button"
          onClick={clear}
          disabled={onlyWelcome && !loading}
          className="grid size-9 place-items-center rounded-xl text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200 disabled:pointer-events-none disabled:opacity-30"
          aria-label="Clear conversation"
          title="Clear conversation"
        >
          <Trash2 className="size-4" />
        </button>
      </div>

      {/* messages */}
      <div
        ref={scrollRef}
        className="scrollbar-thin flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {m.role === "user" && <UserMessage msg={m} />}
              {m.role === "assistant" && <AssistantMessage msg={m} animate={m.id === animateId} onTick={onTick} />}
              {m.role === "error" && <ErrorMessage msg={m} onRetry={retry} />}
            </motion.div>
          ))}
          {loading && (
            <motion.div key="thinking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Thinking />
            </motion.div>
          )}
        </AnimatePresence>

        {onlyWelcome && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="pl-11"
          >
            <p className="eyebrow mb-3">Try asking</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.slice(0, 5).map((s, i) => (
                <motion.button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.06 }}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-left text-[13px] text-zinc-300 transition hover:border-violet-400/50 hover:bg-violet-400/10 hover:text-white"
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* follow-up chips */}
      {!onlyWelcome && !loading && freshSuggestions.length > 0 && (
        <div className="scrollbar-thin flex gap-2 overflow-x-auto px-4 pb-2 sm:px-5 [mask-image:linear-gradient(to_right,#000_85%,transparent)]">
          {freshSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-xs text-zinc-400 transition hover:border-violet-400/40 hover:text-white"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* composer */}
      <form onSubmit={onSubmit} className="border-t border-white/[0.06] p-3 sm:p-4">
        <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-ink-950/70 p-2 pl-4 transition focus-within:border-violet-400/50 focus-within:shadow-[0_0_0_4px_rgba(167,139,250,0.1)]">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_MESSAGE_LENGTH))}
            onKeyDown={onKeyDown}
            rows={1}
            placeholder={`Ask about ${profile.first}…`}
            aria-label={`Ask a question about ${profile.first}`}
            className="max-h-[140px] flex-1 resize-none bg-transparent py-2 text-[15px] text-white placeholder:text-zinc-600 focus:outline-none [&:focus-visible]:outline-none"
          />
          {loading ? (
            <button
              type="button"
              onClick={stop}
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/15"
              aria-label="Stop"
            >
              <Square className="size-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-teal-400 text-ink-950 shadow-[0_6px_20px_-4px_rgba(167,139,250,0.7)] transition hover:brightness-110 active:scale-95 disabled:from-zinc-700 disabled:to-zinc-700 disabled:text-zinc-500 disabled:shadow-none"
              aria-label="Send"
            >
              <ArrowUp className="size-4.5" strokeWidth={2.5} />
            </button>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 px-1 font-mono text-[10.5px] text-zinc-600">
          <span className="truncate">
            <span className="hidden sm:inline">Enter to send · Shift+Enter for new line · </span>Remembers your last few questions
          </span>
          <span className={remaining < 50 ? "text-amber-300" : ""}>
            {input.length}/{MAX_MESSAGE_LENGTH}
          </span>
        </div>
      </form>
    </div>
  );
}
