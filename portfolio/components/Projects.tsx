"use client";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/content";
import { Arrow, Head } from "./ui";

// No screenshots were supplied, so each project gets a diagram of its own workflow.
function Art({ p, index }: { p: Project; index: number }) {
  return (
    <div className="art" role="img" aria-label={`${p.title} workflow: ${p.flow.join(", ")}`}>
      <div className="art-in">
        <span className="art-num">0{index + 1}</span>
        {index === 0 && <div className="bars" aria-hidden="true">{Array.from({ length: 38 }, (_, i) => <i key={i} style={{ flexGrow: [1, 3, 1, 2, 1, 4, 2][i % 7] }} />)}<b /></div>}
        {index === 1 && <div className="field" aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>}
        {index === 2 && <svg className="trend" viewBox="0 0 400 140" aria-hidden="true"><path d="M0 120 C60 110 80 70 130 80 S210 120 260 66 S340 40 400 14" /><path d="M0 139 H400" /></svg>}
        <ol aria-hidden="true">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
      </div>
      <small>Workflow illustration, not a product screenshot</small>
    </div>
  );
}

export default function Projects() {
  const [current, setCurrent] = useState<Project | null>(null);
  const [anchor, setAnchor] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const savedY = useRef<number | null>(null);

  // A modal dialog keeps the page where it is, so scroll position survives.
  useEffect(() => {
    const d = dialog.current!;
    if (current && !d.open) {
      d.showModal();
      d.scrollTop = 0;
      if (anchor) document.getElementById(anchor)?.scrollIntoView();
      document.documentElement.style.overflow = "hidden";
    }
    if (!current && d.open) d.close();
    if (!current) {
      document.documentElement.style.overflow = "";
      if (savedY.current !== null) {
        const y = savedY.current;
        savedY.current = null;
        requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
      }
    }
  }, [current, anchor]);

  // The browser Back button closes the case study.
  useEffect(() => {
    const before = history.scrollRestoration;
    const pop = () => setCurrent(null);
    addEventListener("popstate", pop);
    return () => { removeEventListener("popstate", pop); history.scrollRestoration = before; };
  }, []);

  const open = (p: Project, to = "") => { savedY.current = window.scrollY; history.scrollRestoration = "manual"; history.pushState({ study: p.id }, ""); setAnchor(to); setCurrent(p); };
  const close = () => (history.state?.study ? history.back() : setCurrent(null));
  const slug = (s: string) => "cs-" + s.toLowerCase().replace(/\W+/g, "-");

  return (
    <section id="projects" className="section">
      <Head label="03 / Selected work" title="Ideas Engineered Into" accent="Reality." sub="A collection of technical projects demonstrating my approach to solving real-world problems through software engineering, data intelligence and emerging technologies." />
      <p className="note">A closer look at the problems I&apos;ve explored and the solutions I&apos;ve built.</p>

      {projects.map((p, i) => (
        <article key={p.id} className={`project${i === 0 ? " flagship" : ""}`}>
          <Art p={p} index={i} />
          <div className="project-info">
            <p className="label">{i === 0 ? "Flagship project · " : `Project 0${i + 1} · `}{p.category}</p>
            <h3 data-reveal>{p.title}</h3>
            <div className="project-body">
              <div><p className="tag">{p.tagline}</p><p>{p.short}</p></div>
              <div>
                <ul className="chips" aria-label="Technology stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="actions">
                  {p.live && <a className="btn magnetic" href={p.live} target="_blank" rel="noopener noreferrer">Launch Live Project<Arrow /></a>}
                  <button className={p.live ? "btn ghost magnetic" : "btn magnetic"} onClick={() => open(p)}>{p.cta}<Arrow /></button>                </div>
              </div>
            </div>
          </div>
        </article>
      ))}

      <dialog ref={dialog} className="study" aria-labelledby="study-title" onCancel={(e) => { e.preventDefault(); close(); }}>
        {current && (
          <>
            <button className="study-close" onClick={close} autoFocus>Close ✕</button>
            <div className="study-in">
              <p className="label">{current.category}</p>
              <h2 id="study-title">{current.full}</h2>
              <p className="tag">{current.tagline}</p>
              {current.live && <a className="btn" href={current.live} target="_blank" rel="noopener noreferrer">Visit Live Website<Arrow /></a>}
              {current.blocks.map((b) => (
                <section key={b.h} id={slug(b.h)}>
                  <h3>{b.h}</h3>
                  {b.p?.map((t) => <p key={t}>{t}</p>)}
                  {b.list && (b.ordered ? <ol>{b.list.map((t) => <li key={t}>{t}</li>)}</ol> : <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>)}
                  {b.pairs && <dl>{b.pairs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
                </section>
              ))}
              <button className="btn ghost" onClick={close}>Back to projects</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
