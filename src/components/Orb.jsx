// The "AI core": layered gradients + rotating rings. Pure CSS, GPU friendly.
export default function Orb({ size = "size-10", thinking = false, className = "" }) {
  return (
    <span className={`relative inline-grid shrink-0 place-items-center ${size} ${className}`} aria-hidden="true">
      <span
        className={`absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#a78bfa,#2dd4bf,#818cf8,#a78bfa)] blur-[6px] ${
          thinking ? "animate-[spin_1.2s_linear_infinite] opacity-90" : "animate-spin-slow opacity-60"
        }`}
      />
      <span className="absolute inset-[2px] rounded-full bg-ink-900" />
      <span
        className={`absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#ede9fe,#a78bfa_40%,#0d9488_100%)] ${
          thinking ? "animate-pulse" : ""
        }`}
      />
      <span className="absolute inset-[22%] rounded-full shadow-[0_0_18px_4px_rgba(167,139,250,0.45)]" />
    </span>
  );
}
