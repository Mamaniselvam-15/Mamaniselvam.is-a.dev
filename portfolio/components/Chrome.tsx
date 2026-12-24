"use client";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/content";

export default function Chrome() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? scrollY / max : 0));
      let current = "home";
      for (const [, id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="topbar">
      <div className="progress" aria-hidden="true" />
      <a className="brand" href="#home">{profile.name}</a>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav" className={open ? "open" : ""} aria-label="Primary">
        {nav.map(([label, id]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let&apos;s Connect</a>
      </nav>
    </header>
  );
}
