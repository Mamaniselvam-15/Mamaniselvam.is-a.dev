"use client";
import { approach, interests, profile, roles } from "@/data/content";
import { Arrow, Head, Resume } from "./ui";
import { FaGithub, FaLinkedinIn, FaRegEnvelope } from "react-icons/fa";

export default function Closing({ hasResume }: { hasResume: boolean }) {
  // There is no mail backend, so the form opens the visitor's email app. It never claims delivery.
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")}\n${f.get("email")}\n${f.get("org") || ""}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
  };
  const links = [
    ["GitHub", profile.github],
    ...(profile.linkedin ? [["LinkedIn", profile.linkedin]] : []),
    ["Email", `mailto:${profile.email}`],
  ];
  return (
    <>
      <section className="section">
        <Head label="08 / How I work" title="From Understanding" accent="to Execution." sub="My approach to technology is driven by curiosity, structured thinking and continuous improvement." />
        <ol className="steps">
          {approach.map(([h, t], i) => <li key={h} data-reveal><span>0{i + 1}</span><h3>{h}</h3><p>{t}</p></li>)}
        </ol>
        <p className="closing-line" data-reveal>Every project is an opportunity to build something useful while becoming a better engineer.</p>
      </section>

      <section className="section next">
        <div>
          <h2 data-reveal>What&apos;s <em>Next?</em></h2>
          <p>I am continuously exploring the evolving intersection of artificial intelligence, full stack engineering and decentralized technologies. These are areas of interest and future direction.</p>
          <ul>{interests.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>My long-term goal is to contribute to innovative technology teams, develop reliable software solutions and grow into an engineering professional capable of transforming complex ideas into meaningful digital products.</p>
        </div>
        <div>
          <h2 data-reveal>Ready for the <em>Next Challenge.</em></h2>
          <p>I am interested in opportunities that allow me to apply my technical knowledge, strengthen my engineering skills and contribute to meaningful technology projects.</p>
          <ul>{roles.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>Open to internships, graduate opportunities and collaborative technology projects.</p>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="label">09 / Let&apos;s connect</p>
        <h2 className="huge" data-reveal>Let&apos;s Build Something <em>Meaningful.</em></h2>
        <p className="note">Great ideas begin with a conversation.</p>
        <div className="contact-grid">
          <div>
            <p>Have an interesting project, internship opportunity or technology idea?</p>
            <p>I&apos;m always interested in connecting with developers, recruiters, innovators and people who are passionate about building meaningful digital solutions.</p>
            <p>Let&apos;s start a conversation.</p>
            <p><strong>{profile.name}</strong><br />{profile.location}<br /><a className="textlink" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <div className="actions">
              <a className="btn magnetic" href={`mailto:${profile.email}`}>Start a Conversation<Arrow /></a>
              <a
                href="/FINAL RESUME MAMANISELVAM R.pdf"
                download="MAMANISELVAM_R_Resume.pdf"
                className="btn ghost"
              >
                Download My Resume
              </a>
            </div>
          </div>
          <form onSubmit={send}>
            <label>Your Name<input name="name" required autoComplete="name" /></label>
            <label>Email Address<input name="email" type="email" required autoComplete="email" /></label>
            <label>Organization<input name="org" autoComplete="organization" /></label>
            <label>Subject<input name="subject" required /></label>
            <label className="full">Your Message<textarea name="message" rows={4} required /></label>
            <button className="btn magnetic">Send Message<Arrow /></button>
            <small>Opens your email app with the message ready to send.</small>
          </form>
        </div>
      </section>

      <footer>
        <p className="foot-name">MAMANI SELVAM R</p>
        <p>Curiosity drives me. Code defines my craft. Innovation shapes my future.</p>
        <p>Artificial Intelligence · Data Science · Software Engineering</p>
        <nav aria-label="Footer">
          {links.map(([l, h]) => (
            <a
              key={l}
              className="textlink footer-social"
              href={h}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px"
              }}
              {...(h.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {l === "GitHub" && <FaGithub size={22} />}
              {l === "LinkedIn" && <FaLinkedinIn size={22} />}
              {l === "Email" && <FaRegEnvelope size={22} />}
              {l}
            </a>
          ))}          {hasResume && <a className="textlink" href="/resume.pdf" download>Resume</a>}
        </nav>
        <p className="fine">© 2026 Mamani Selvam R. All rights reserved. Designed with purpose. Built with passion.</p>
      </footer>
    </>
  );
}
