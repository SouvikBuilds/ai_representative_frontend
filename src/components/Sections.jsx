import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Check, Code2, Copy, Database, GraduationCap, Mail, MapPin,
  MessageSquare, ShieldCheck, Sparkles, Sprout, Trophy, Wrench, Zap,
} from "lucide-react";
import Chat from "./Chat.jsx";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import {
  achievements, growth, journey, marquee, profile, projects, skills, stats, strengths,
} from "../data/profile.js";

const ease = [0.22, 1, 0.36, 1];
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease },
};

function SectionHeading({ index, eyebrow, title, accent, sub }) {
  return (
    <motion.div {...reveal} className="mb-12 max-w-3xl sm:mb-16">
      <p className="eyebrow mb-4 flex items-center gap-3">
        <span className="text-violet-300">{index}</span>
        <span className="h-px w-8 bg-white/15" />
        {eyebrow}
      </p>
      <h2 className="text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
        {title} <span className="font-serif font-normal italic text-gradient">{accent}</span>
      </h2>
      {sub && <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{sub}</p>}
    </motion.div>
  );
}

/* ───────────────────────── HERO ───────────────────────── */

export function Hero({ chatRef }) {
  const words = ["Meet", "Souvik,"];
  return (
    <section id="top" className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:pb-24">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:gap-14">
        <div className="min-w-0 text-center xl:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="glass mx-auto mb-7 inline-flex max-w-full items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-left text-xs text-zinc-300 xl:mx-0"
          >
            <span className="rounded-full bg-gradient-to-r from-violet-400 to-teal-400 px-2 py-0.5 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-950">
              Live
            </span>
            An AI that knows his work — and won't oversell it
          </motion.div>

          <h1 className="text-[clamp(2.9rem,9vw,6.4rem)] font-medium leading-[0.95] tracking-[-0.035em] text-white">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="inline-block font-serif font-normal italic text-gradient"
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.38, ease }}
            >
              through his AI.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-zinc-400 xl:mx-0"
          >
            {profile.tagline} Skip the résumé skim — ask his AI representative anything about his{" "}
            <span className="text-zinc-200">projects, skills and fit</span>. Honest answers, grounded only in facts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-500 xl:justify-start"
          >
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-violet-300" />{profile.location}</span>
            <span className="inline-flex items-center gap-1.5"><GraduationCap className="size-4 text-teal-300" />B.Tech IT · {profile.college.split(",")[0]}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center xl:justify-start"
          >
            <button
              type="button"
              onClick={() => chatRef.current?.ask("Why should we hire Souvik?")}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white px-6 py-3.5 text-[15px] font-semibold text-ink-950 transition hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.8)] sm:w-auto"
            >
              <Sparkles className="size-4" />
              Ask “Why hire Souvik?”
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-3.5 text-[15px] font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/5 sm:w-auto"
            >
              See his work <ArrowDown className="size-4" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-4 xl:mx-0 xl:max-w-none"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col justify-between gap-2 bg-ink-950/90 px-4 py-4 text-left">
                <dt className="font-mono text-[10px] uppercase leading-relaxed tracking-wider text-zinc-500">{s.label}</dt>
                <dd className="text-2xl leading-none font-semibold tracking-tight text-white">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          id="chat"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className="relative mx-auto w-full min-w-0 max-w-2xl scroll-mt-24 xl:max-w-none"
        >
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-tr from-violet-600/25 via-transparent to-teal-500/20 blur-3xl" />
          <Chat ref={chatRef} />
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── MARQUEE ───────────────────────── */

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900/40 py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em] text-zinc-500">
            {t}
            <span className="text-violet-400/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── PROJECTS ───────────────────────── */

function ProjectCard({ p, i, onAsk }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 transition-colors duration-500 hover:border-white/15 sm:p-8 ${
        p.featured ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_1fr] md:gap-10" : ""
      }`}
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex flex-col">
        <div className="mb-6 flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-zinc-500">
            0{i + 1} <span className="text-zinc-700">/</span> {p.year}
          </span>
          {p.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> Live in production
            </span>
          )}
        </div>
        <h3 className={`font-medium tracking-tight text-white ${p.featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{p.name}</h3>
        <p className="mt-1.5 font-serif text-xl italic text-violet-200/80">{p.kind}</p>
        <p className="mt-5 leading-relaxed text-zinc-400">{p.blurb}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <button
            type="button"
            onClick={() => onAsk(p.ask)}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-400/10 px-4 py-2.5 text-sm font-medium text-violet-100 transition hover:bg-violet-400/20"
          >
            <MessageSquare className="size-4" /> Ask the AI about it
          </button>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/5"
            >
              Visit live <ArrowUpRight className="size-4" />
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/5"
            >
              <GithubIcon className="size-4" /> View code
            </a>
          )}
        </div>
      </div>

      <ul className={`relative grid content-start gap-2 ${p.featured ? "mt-8 md:mt-0" : "mt-6"}`}>
        {p.featured && <li className="eyebrow mb-2">Under the hood</li>}
        {p.highlights.map((h) => (
          <li
            key={h}
            className={`flex items-center gap-3 text-sm text-zinc-300 ${
              p.featured ? "rounded-2xl border border-white/[0.06] bg-ink-950/60 px-4 py-3.5" : ""
            }`}
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal-400/10">
              <Check className="size-3 text-teal-300" />
            </span>
            {h}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function Projects({ onAsk }) {
  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title="Real apps, not"
        accent="tutorial clones."
        sub="Four projects in about a year — each one adding new tech: refresh-token auth, deployment, payments, AI APIs and safe code execution."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} p={p} i={i} onAsk={onAsk} />
        ))}
      </div>
      <motion.div {...reveal} className="mt-8 flex justify-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <GithubIcon className="size-4" /> More code on GitHub
          <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── HONEST TAKE ───────────────────────── */

export function Honest({ onAsk }) {
  return (
    <section id="honest" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        index="02"
        eyebrow="Honest by design"
        title="Strengths with proof."
        accent="Gaps, out loud."
        sub="His AI is instructed to be honest first and persuasive second. Here's the same take, at a glance."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {[
          { title: "Strengths", icon: ShieldCheck, tone: "teal", list: strengths.map((s) => [s.title, s.proof]) },
          { title: "Growing into", icon: Sprout, tone: "amber", list: growth.map((g) => [g.title, g.note]) },
        ].map((col, ci) => (
          <motion.div
            key={col.title}
            {...reveal}
            transition={{ ...reveal.transition, delay: ci * 0.12 }}
            className="rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className={`grid size-10 place-items-center rounded-xl ${col.tone === "teal" ? "bg-teal-400/10 text-teal-300" : "bg-amber-400/10 text-amber-300"}`}>
                <col.icon className="size-5" />
              </span>
              <h3 className="text-xl font-medium text-white">{col.title}</h3>
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {col.list.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[auto_1fr] gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="pt-0.5 font-mono text-xs text-zinc-600">0{i + 1}</span>
                  <div>
                    <p className="font-medium text-zinc-100">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <motion.blockquote
        {...reveal}
        className="relative mt-5 overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-violet-500/10 via-ink-900/60 to-teal-500/10 p-8 sm:p-12"
      >
        <span className="absolute -top-6 left-6 font-serif text-[10rem] leading-none text-violet-400/10">“</span>
        <p className="relative font-serif text-2xl leading-snug text-zinc-100 sm:text-3xl md:text-4xl">
          Biggest gap is experience. But every project added new tools — from payments to AI APIs to deployment — so the gap
          closes quickly <span className="italic text-gradient">in the right environment.</span>
        </p>
        <footer className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="eyebrow">— His AI, when asked about weaknesses</span>
          <button
            type="button"
            onClick={() => onAsk("What are Souvik's honest weaknesses?")}
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
          >
            <MessageSquare className="size-4" /> Ask it yourself
          </button>
        </footer>
      </motion.blockquote>
    </section>
  );
}

/* ───────────────────────── SKILLS ───────────────────────── */

const skillIcons = { Code2, Zap, Database, Wrench };

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        index="03"
        eyebrow="Toolkit"
        title="Full-stack,"
        accent="with a backend lean."
        sub="MERN at the core, security-minded by habit, and comfortable wiring in third-party services."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => {
          const Icon = skillIcons[g.icon];
          return (
            <motion.div
              key={g.group}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="group rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 transition hover:-translate-y-1 hover:border-violet-400/25"
            >
              <span className="mb-8 grid size-11 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-teal-500/10 text-violet-200 transition group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="eyebrow mb-4">{g.group}</h3>
              <ul className="space-y-2">
                {g.items.map((s) => (
                  <li key={s} className="text-lg font-medium text-zinc-100">{s}</li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
      <motion.div
        {...reveal}
        className="mt-4 flex flex-col gap-3 rounded-3xl border border-dashed border-white/10 p-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>
          <span className="text-zinc-200">Auth specialties:</span> JWT, refresh tokens, HTTP-only cookies, bcrypt, Magic Link.
        </p>
        <p>
          <span className="text-zinc-200">Integrations:</span> Cloudinary · ClipDrop · Razorpay (test)
        </p>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── JOURNEY ───────────────────────── */

export function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="04" eyebrow="Journey" title="Consistent," accent="from day one." />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-white/10 before:to-transparent">
          {journey.map((j, i) => (
            <motion.li
              key={j.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className="relative grid grid-cols-[40px_1fr] gap-4"
            >
              <span className={`relative z-10 grid size-10 place-items-center rounded-full border ${i === 0 ? "border-violet-400/50 bg-violet-500/20 text-violet-200" : "border-white/10 bg-ink-900 text-zinc-400"}`}>
                <GraduationCap className="size-4" />
              </span>
              <div className="rounded-2xl border border-white/[0.07] bg-ink-900/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-500">{j.period}</span>
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-xs ${i === 0 ? "bg-violet-400/10 text-violet-200" : "bg-teal-400/10 text-teal-200"}`}>
                    {j.note}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-medium text-white sm:text-xl">{j.title}</h3>
                <p className="mt-0.5 text-sm text-zinc-400">{j.place}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div {...reveal} className="flex flex-col gap-4">
          <p className="eyebrow">Recognition</p>
          {achievements.map((a) => {
            const [head, tail] = a.split(" — ");
            return (
              <div key={a} className="flex gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-amber-400/[0.06] to-transparent p-5">
                <Trophy className="mt-0.5 size-5 shrink-0 text-amber-300" />
                <div>
                  <p className="font-medium text-zinc-100">{head}</p>
                  <p className="mt-1 text-sm text-zinc-400">{tail}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── CONTACT ───────────────────────── */

export function Contact({ onTalk }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <motion.div
        {...reveal}
        className="gradient-border relative overflow-hidden rounded-[36px] bg-ink-900/70 px-6 py-16 text-center sm:px-12 sm:py-24"
      >
        <div className="absolute left-1/2 top-0 -z-0 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[100px]" />
        <div className="relative">
          <p className="eyebrow mb-6">05 · The human behind the AI</p>
          <h2 className="mx-auto max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-white">
            The AI can't promise anything.
            <br />
            <span className="font-serif font-normal italic text-gradient">Souvik can.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-zinc-400 sm:text-lg">
            Interviews, availability and offers are conversations for him directly. Open to junior & intern full-stack,
            MERN, React or Node.js roles.
          </p>

          <div className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-semibold text-ink-950 transition hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.8)]"
            >
              <Mail className="size-4" /> Email Souvik
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-4 font-mono text-sm text-zinc-300 transition hover:bg-white/5"
            >
              {copied ? <Check className="size-4 text-teal-300" /> : <Copy className="size-4" />}
              {copied ? "Copied!" : profile.email}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[
              { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
              { href: profile.github, label: "GitHub", Icon: GithubIcon },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/25 hover:text-white">
                <Icon className="size-4" /> {label}
                <ArrowUpRight className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
            <button type="button" onClick={onTalk} className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-100 transition hover:bg-violet-400/20">
              <MessageSquare className="size-4" /> Or keep chatting
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-8 text-sm text-zinc-600 sm:flex-row sm:px-6">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p className="font-mono text-xs">AI answers come only from Souvik's verified profile.</p>
    </footer>
  );
}
