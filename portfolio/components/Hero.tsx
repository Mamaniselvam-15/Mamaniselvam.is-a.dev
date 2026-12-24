/* eslint-disable @next/next/no-img-element */
import { profile } from "@/data/content";
import { Arrow } from "./ui";
import { FaGithub, FaLinkedinIn, FaRegEnvelope } from "react-icons/fa";

export default function Hero({ hasResume }: { hasResume: boolean }) {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="stage">
        <div className="hero-left">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1 aria-label="MAMANI SELVAM"><span aria-hidden="true"><b><i>M</i><i>A</i><i>M</i><i>A</i><i>N</i><i>I</i></b></span><span aria-hidden="true"><b><i>S</i><i>E</i><i>L</i><i>V</i><i>A</i><i>M</i></b></span></h1>
          <p className="open-to">
            <i />Open to Opportunities
          </p>

          <div className="hero-socials">

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            )}

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <FaRegEnvelope />
            </a>

          </div>
        </div>

        {/* The original photograph: whole frame, original ratio, no filters or overlays. */}
        <figure className="portrait">
          <div className="portrait-in">
            <img src="/Photo.png" width={1098} height={1433} alt="Mamani Selvam R in a navy suit and white shirt" fetchPriority="high" />
          </div>
        </figure>

        <div className="hero-right">
          <p className="role">
            B.TECH ARTIFICIAL INTELLIGENCE AND DATA SCIENCE
            <br />
            Full Stack Developer
          </p>
          <p>{profile.intro}</p>
          <div className="actions">
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <a
                className="btn magnetic"
                href="#projects"
                style={{
                  whiteSpace: "nowrap",
                  padding: "12px 16px",
                  fontSize: "14px"
                }}
              >
                Explore My Work <Arrow />
              </a>
              <a
                href="/FINAL RESUME MAMANISELVAM R.pdf"
                download="MAMANISELVAM_R_Resume.pdf"
                className="btn ghost magnetic"
              >
                Resume ↓
              </a>
            </div>

            <a
              className="textlink"
              href="#contact"
              style={{ width: "100%", textAlign: "left" }}
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>

        <p className="chapter">Entering my digital workspace.</p>

        <div className="laptop" aria-hidden="true">
          <div className="screen">
            <pre>{`const focus = [
  "Artificial Intelligence",
  "Data Science",
  "Full Stack Development",
  "Blockchain",
  "Intelligent Automation",
];`}</pre>
          </div>
          <div className="base" />
        </div>

        <div className="world">
          <p><span>From curiosity to <em>code.</em></span><span>From ideas to <em>impact.</em></span></p>
          <small>Building intelligent systems. Engineering meaningful experiences.</small>
        </div>

        <a className="cue" href="#about">Scroll to discover my journey.<i /></a>
        <a className="skip" href="#about">Skip Intro</a>
      </div>
    </section>
  );
}
