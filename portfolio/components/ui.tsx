import { profile } from "@/data/content";

export const Arrow = ({ down = false }) => (
  <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d={down ? "M8 2v11M3 8.5 8 13.5l5-5" : "M3 13 13 3M5 3h8v8"} fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export function Resume({ className = "btn", label = "Download Résumé" }: { has: boolean; className?: string; label?: string }) {
  return (
    <a
      className={`${className} magnetic`}
      href="/resume.pdf"
      download="D:\Profect\mamani-portfolio\portfolio\public\FINAL RESUME MAMANISELVAM R.pdf"
    >
      {label}
      <Arrow down />
    </a>
  );
}

export function Head({ label, title, accent, sub }: { label: string; title: string; accent: string; sub?: string }) {
  return (
    <header className="head">
      <p className="label">{label}</p>
      <h2 data-reveal>{title} <em>{accent}</em></h2>
      {sub && <p className="sub" data-reveal>{sub}</p>}
    </header>
  );
}
