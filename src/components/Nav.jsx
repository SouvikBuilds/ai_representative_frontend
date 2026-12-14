import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageSquare, X } from "lucide-react";
import Orb from "./Orb.jsx";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { profile } from "../data/profile.js";

const links = [
  { href: "#work", label: "Work" },
  { href: "#honest", label: "Honest take" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ onTalk }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4 ${
          scrolled ? "glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" : "border border-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Home">
          <Orb size="size-8" />
          <span className="font-serif text-xl tracking-tight text-white">
            Souvik<span className="text-violet-300">.ai</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hidden size-9 place-items-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white sm:grid">
            <GithubIcon className="size-[18px]" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hidden size-9 place-items-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white sm:grid">
            <LinkedinIcon className="size-[17px]" />
          </a>
          <button
            type="button"
            onClick={onTalk}
            className="hidden items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold text-ink-950 transition hover:bg-violet-100 sm:inline-flex"
          >
            <MessageSquare className="size-4" /> Talk to AI
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-xl text-zinc-300 transition hover:bg-white/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl bg-ink-900/90 p-3 md:hidden"
          >
            <ul className="grid gap-1">
              {links.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 text-base text-zinc-200 hover:bg-white/5">
                    {l.label}
                    <span className="font-mono text-xs text-zinc-600">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-2 border-t border-white/5 pt-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onTalk();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink-950"
              >
                <MessageSquare className="size-4" /> Talk to AI
              </button>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-12 place-items-center rounded-xl border border-white/10 text-zinc-300">
                <GithubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center rounded-xl border border-white/10 text-zinc-300">
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
