/* eslint-disable @next/next/no-img-element */
import { about, achievements, certifications, education, experience, skills } from "@/data/content";
import { Head, Resume } from "./ui";

// Coral underline draws under selected keywords as you scroll.
function Keywords({ text }: { text: string }) {
  const parts = text.split(/(full stack development|machine learning|blockchain technology|intelligent automation|real-world challenges|intelligent algorithms|measurable value)/);
  return <>{parts.map((p, i) => (i % 2 ? <span key={i} className="kw">{p.split(" ").map((word, j, words) => <span key={j}><span className="kw-group">{Array.from(word).map((letter, k) => <span key={k} className="kw-letter">{letter}</span>)}</span>{j < words.length - 1 ? " " : ""}</span>)}</span> : p))}</>;
}

function About({ hasResume }: { hasResume: boolean }) {
  return (
    <section id="about" className="section">
      <Head label="01 / The person behind the code" title="More Than" accent="Just Code." sub="A curious mind. An engineering mindset. A passion for building what matters." />
      <div className="about-grid">
        <div className="about-photo-col">
          <figure className="about-photo">
            <img src="/Photo.png" width={1098} height={1433} loading="lazy" alt="Portrait of Mamani Selvam R" />
          </figure>
          <p className="note">that&apos;s me — Kanchipuram, Tamil Nadu</p>
        </div>
        <div className="bio">
          {about.bio.map((p, i) => <p key={i} className={i === 0 ? "lead" : undefined} data-reveal><Keywords text={p} /></p>)}
          <blockquote data-reveal>{about.philosophy}</blockquote>
          <a
            href="/FINAL RESUME MAMANISELVAM R.pdf"
            download="MAMANISELVAM_R_Resume.pdf"
            className="btn magnetic"
          >
            Download Resume ↓
          </a>
          <div className="two">
            <div><h3>Current Focus</h3><ul>{about.focus.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div><h3>Professional Values</h3><ul>{about.values.map((f) => <li key={f}>{f}</li>)}</ul></div>
          </div>
        </div>
      </div>
      <dl className="stats">
        {about.stats.map(([n, l]) => <div key={l} data-reveal><dt>{l}</dt><dd>{n}</dd></div>)}
      </dl>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="expertise">
      <div className="track">
        <div className="intro-panel">
          <Head label="02 / My technical toolkit" title="The Technology Behind" accent="My Work." sub="A multidisciplinary technical foundation spanning software development, artificial intelligence, data analytics, blockchain and digital product design." />
          <p className="note">Tools I use. Technologies I explore. Problems I solve.</p>
        </div>
        {skills.map((s, i) => (
          <article key={s.name} className={`panel${i % 4 === 2 ? " cream" : ""}`} tabIndex={0}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span className="icon" aria-hidden="true">{s.icon}</span>
            <h3>{s.name}</h3>
            {s.text && <p>{s.text}</p>}
            <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <>
      <section id="experience" className="section">
        <Head label="04 / Professional journey" title="Learning Through" accent="Real-World Experience." sub="Hands-on internship experiences that have helped me connect academic knowledge with practical software development and digital product design." />
        <div className="timeline"><span className="line" />
          {experience.map((e) => (
            <article key={e.role} data-reveal>
              <span className="year">{e.year}</span>
              <div>
                <p className="when">{e.when}</p>
                <h3>{e.role}</h3>
                {e.project && <p className="place">{e.project}</p>}
                <p>{e.overview}</p>
                <details>
                  <summary>Responsibilities and contributions</summary>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p><strong>Technical exposure:</strong> {e.tech}</p>
                  <p><strong>Outcome:</strong> {e.outcome}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section cream-section">
        <Head label="05 / Academic foundation" title="Where My Engineering" accent="Journey Began." />
        <div className="timeline"><span className="line" />
          {education.map((e) => (
            <article key={e.title} data-reveal>
              <span className="year">{e.year}</span>
              <div>
                <p className="when">{e.meta}</p>
                <h3>{e.title}</h3>
                <p className="place">{e.place}</p>
                <p>{e.text}</p>
                {e.interests.length > 0 && <ul className="chips" aria-label="Areas of interest">{e.interests.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="section">
        <Head label="06 / Recognition" title="Challenges Accepted." accent="Milestones Achieved." sub="Technical competitions and collaborative challenges that have strengthened my problem-solving abilities, creativity and engineering mindset." />
        <p className="note">Beyond the classroom.</p>
        <div className="awards">
          {achievements.map((a) => (
            <details key={a.name} data-reveal>
              <summary>
                <span className="when">{a.year}</span>
                <span className="award-name">{a.name}</span>
                <span className="mark">{a.mark}</span>
              </summary>
              <div><h3>{a.title}</h3><p>{a.text}</p></div>
            </details>
          ))}
        </div>
      </section>

      <section id="certifications" className="section">
        <Head label="07 / Continuous learning" title="Always Learning." accent="Always Evolving." sub="Continuously expanding my technical foundation through industry-oriented learning programs and professional certifications." />
        <div className="certs">
          {certifications.map(([org, list]) => (
            <div key={org} data-reveal>
              <h3>{org}</h3>
              {list.map(([name, text]) => <details key={name}><summary>{name}</summary><p>{text}</p></details>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const Sections = { About, Expertise, Journey };
export default Sections;
