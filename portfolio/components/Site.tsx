"use client";
import { useRef } from "react";
import Chrome from "./Chrome";
import Preloader from "./Preloader";
import Hero from "./Hero";
import Sections from "./Sections";
import Projects from "./Projects";
import Closing from "./Closing";
import { useSiteMotion } from "./motion";

export default function Site({ hasResume }: { hasResume: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useSiteMotion(root);
  return (
    <div ref={root}>
      <a className="skip-link" href="#about">Skip to content</a>
      <Preloader />
      <Chrome />
      <main>
        <Hero hasResume={hasResume} />
        <Sections.About hasResume={hasResume} />
        <Sections.Expertise />
        <Projects />
        <Sections.Journey />
        <Closing hasResume={hasResume} />
      </main>
    </div>
  );
}
