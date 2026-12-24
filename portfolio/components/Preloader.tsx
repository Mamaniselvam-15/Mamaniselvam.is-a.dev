"use client";
import { useEffect, useState } from "react";

// Progress reflects real work: the hero photograph and the web fonts. No artificial delay.
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let loaded = 0;
    const tasks: Promise<unknown>[] = [
      new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = "/Photo.png"; }),
      document.fonts.load('700 1em "Space Grotesk Variable"'),
      document.fonts.load('italic 1em "Instrument Serif"'),
      document.fonts.load('400 1em "Manrope Variable"'),
    ];
    tasks.forEach((t) => t.finally(() => setPct(Math.round((++loaded / tasks.length) * 100))));
    let alive = true;
    const finish = () => alive && setDone(true);
    Promise.allSettled(tasks).then(finish);
    const safety = setTimeout(finish, 6000); // never trap a visitor on a slow connection
    return () => { alive = false; clearTimeout(safety); };
  }, []);

  useEffect(() => {
    if (!done) return;
    document.documentElement.classList.add("ready");
    const t = setTimeout(() => setGone(true), 800);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;
  return (
    <div className={`loader${done ? " out" : ""}`} role="status" aria-label={`Initializing the experience, ${pct}%`}>
      <p className="loader-name"><span><b>MAMANI SELVAM R</b></span><span><b>PORTFOLIO</b></span></p>
      <p className="loader-note">Initializing the experience...</p>
      <span className="loader-pct">{pct}%</span>
      <i style={{ transform: `scaleX(${pct / 100})` }} />
      <noscript><style>{".loader{display:none}"}</style></noscript>
    </div>
  );
}
