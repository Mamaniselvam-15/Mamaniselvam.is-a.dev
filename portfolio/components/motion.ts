"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useSiteMotion(root: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const q = <T extends Element = HTMLElement>(s: string) => root.current!.querySelector<T & HTMLElement>(s)!;

    // Pinned hero sequence. Short screens and reduced motion get the plain stacked layout.
    mm.add({ wide: "(min-width: 900px) and (min-height: 560px)", tall: "(max-width: 899px) and (min-height: 600px)", calm: "(prefers-reduced-motion: reduce)" }, (ctx) => {
      const { wide, tall, calm } = ctx.conditions!;
      if (calm || (!wide && !tall)) return;
      const hero = q(".hero");
      hero.classList.add("cinema");

      const laptop = q(".laptop"), screen = q(".screen"), portrait = q(".portrait");
      // Zoom maths: scale about the screen centre until the screen covers the viewport.
      const centreY = () => laptop.offsetTop + screen.offsetTop + screen.offsetHeight / 2;
      const cover = () => Math.max(innerWidth / screen.clientWidth, innerHeight / screen.clientHeight) * 1.12;
      const setOrigin = () => gsap.set(laptop, { transformOrigin: `50% ${screen.offsetTop + screen.offsetHeight / 2}px` });
      setOrigin();
      ScrollTrigger.addEventListener("refreshInit", setOrigin);

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: { trigger: hero, start: "top top", end: wide ? "+=450%" : "+=320%", pin: ".stage", scrub: true, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      // The timeline is 100 units long, so positions read as percentages.
      tl.to([".cue", ".skip"], { autoAlpha: 0, duration: 4 }, 12)
        .to(".hero-left", { xPercent: wide ? -30 : 0, y: wide ? 0 : -60, autoAlpha: 0, duration: 18 }, 15)
        .to(".hero-right", { xPercent: wide ? 30 : 0, y: wide ? 0 : 60, autoAlpha: 0, duration: 18 }, 15)
        // Only the frame moves and scales uniformly; the picture itself is never touched.
        .to(portrait, { x: () => (wide ? innerWidth / 2 - (portrait.offsetLeft + portrait.offsetWidth / 2) : 0), scale: 1.04, duration: 18 }, 17)
        // Photo and laptop sit apart so nothing ever covers the photograph.
        .to(portrait, { x: () => innerWidth * (wide ? 0.22 : 0.5) - (portrait.offsetLeft + portrait.offsetWidth / 2), y: () => (wide ? 0 : -innerHeight * 0.14), scale: () => (wide ? 0.72 : 0.62), duration: 10 }, 35)
        .fromTo(".chapter", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 7 }, 38)
        .fromTo(laptop, { autoAlpha: 0, x: () => (wide ? innerWidth * 0.4 : 0), y: () => innerHeight * 0.45, scale: 0.6 },
          { autoAlpha: 1, x: () => (wide ? innerWidth * 0.22 : 0), y: () => innerHeight * (wide ? 0 : 0.25), scale: wide ? 0.6 : 0.9, duration: 11 }, 45)
        .to([portrait, ".chapter"], { autoAlpha: 0, x: () => -innerWidth * 0.7, duration: 8 }, 58)
        .to(laptop, { x: 0, y: () => innerHeight / 2 - centreY(), scale: 1, duration: 11 }, 64)
        .to(".screen pre", { autoAlpha: 0, duration: 8 }, 76)
        .to(laptop, { scale: cover, ease: "power2.in", duration: 20 }, 75)
        .fromTo(".world > p span, .world small", { autoAlpha: 0, yPercent: 70, filter: "blur(10px)" },
          { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", stagger: 1, duration: 3 }, 95)
        .set({}, {}, 100);

      return () => { ScrollTrigger.removeEventListener("refreshInit", setOrigin); hero.classList.remove("cinema"); };
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 44, autoAlpha: 0, filter: "blur(6px)", duration: 0.9, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".kw").forEach((el) =>
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", end: "top 50%", scrub: true } }).fromTo(el, { backgroundSize: "0% 2px" }, { backgroundSize: "100% 2px", duration: 1, ease: "none" }, 0).fromTo(el.querySelectorAll(".kw-letter"), { skewX: 0 }, { skewX: -14, duration: 0.08, stagger: { amount: 0.92 }, ease: "none", immediateRender: true }, 0));
      gsap.utils.toArray<HTMLElement>(".timeline").forEach((el) =>
        gsap.fromTo(el.querySelector(".line"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 70%", scrub: true } }));
      gsap.utils.toArray<HTMLElement>(".art").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true } });
        gsap.fromTo(el.querySelector(".art-in"), { yPercent: 6, scale: 0.94 }, { yPercent: -3, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // Container-level drift for the About portrait; no crop, no distortion.
      gsap.fromTo(".about-photo", { y: 40 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".about-grid", start: "top bottom", end: "bottom top", scrub: true } });
    });

    // Horizontal skill panels on desktop.
    mm.add("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const section = q(".expertise"), track = q(".track");
      section.classList.add("horizontal");
      const distance = () => track.scrollWidth - document.documentElement.clientWidth;
      const tween = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true } });
      // Keyboard users: bring a focused panel into view.
      const onFocus = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement).closest<HTMLElement>(".panel");
        const st = tween.scrollTrigger!;
        if (panel) window.scrollTo({ top: st.start + Math.min(distance(), Math.max(0, panel.offsetLeft - 48)), behavior: "instant" });
      };
      track.addEventListener("focusin", onFocus);
      return () => { track.removeEventListener("focusin", onFocus); section.classList.remove("horizontal"); };
    });

    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const off = gsap.utils.toArray<HTMLElement>(".magnetic").map((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 });
        };
        const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
      });
      return () => off.forEach((f) => f());
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: root });
}
