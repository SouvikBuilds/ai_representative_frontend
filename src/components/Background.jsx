import { useEffect, useRef } from "react";

/** Fixed ambient backdrop: aurora blobs, grid, grain, and a soft cursor glow (desktop only). */
export default function Background() {
  const glow = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (glow.current) glow.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-40 -top-40 size-[38rem] animate-float rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute -right-32 top-1/4 size-[32rem] animate-float rounded-full bg-teal-500/10 blur-[120px] [animation-delay:-3s]" />
      <div className="absolute bottom-[-12rem] left-1/3 size-[36rem] animate-float rounded-full bg-indigo-600/15 blur-[140px] [animation-delay:-6s]" />
      <div
        ref={glow}
        className="absolute left-0 top-0 hidden size-[600px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.07),transparent_60%)] will-change-transform md:block"
      />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
