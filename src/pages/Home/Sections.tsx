import { STRENGTHS, EXPERIENCE, PROJECTS, LEARNING, HOBBIES } from '../../data/portfolio';

export const AboutSection = () => (
  <section className="pw-section" id="about" aria-labelledby="about-heading">
    <div className="pw-container">
      <p className="pw-kicker">01 — About me</p>
      <h2 id="about-heading">A little about me</h2>
      <div className="pw-chip-row">
        <span className="pw-chip">📍 Based in China</span>
        <span className="pw-chip">💼 AI Product Manager</span>
        <span className="pw-chip">🎯 AI tools · Strategy · UX</span>
      </div>
      <div className="pw-prose">
        <p>
          I translate ambiguity into roadmaps: from discovery and prioritization to launch and iteration. I
          care about the whole loop—data, model behavior, UX, and the story we tell stakeholders.
        </p>
        <p>
          Outside of specs and spreadsheets, I stay curious about how people adopt new technology and what
          makes a product feel trustworthy.
        </p>
      </div>
    </div>
  </section>
);

export const StrengthsSection = () => (
  <section className="pw-section pw-section--muted" id="strengths" aria-labelledby="strengths-heading">
    <div className="pw-container">
      <p className="pw-kicker">02 — Strengths</p>
      <h2 id="strengths-heading">What I bring to the table</h2>
      <div className="pw-card-grid pw-card-grid--3">
        {STRENGTHS.map((s, i) => (
          <article key={s.title} className="pw-card">
            <div className="pw-card__head">
              <div
                className="pw-card__icon"
                style={{
                  background: [ '#ede9fe', '#fce7f3', '#fef3c7' ][i % 3],
                }}
              >
                {s.emoji}
              </div>
              <h3>{s.title}</h3>
            </div>
            <p>{s.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const ExperienceSection = () => (
  <section className="pw-section" id="experience" aria-labelledby="experience-heading">
    <div className="pw-container">
      <p className="pw-kicker">03 — Experience</p>
      <h2 id="experience-heading">Where I&apos;ve been</h2>
      <div className="pw-timeline">
        {EXPERIENCE.map((job) => (
          <div key={job.id} className="pw-timeline__item">
            <div className="pw-timeline__card">
              <p className="pw-timeline__meta">{job.meta}</p>
              <h3 style={{ fontFamily: 'var(--pw-font-display)', fontSize: '1.1rem', marginBottom: '0.35rem' }}>
                {job.title}
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--pw-muted)' }}>{job.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ProjectsSection = () => (
  <section className="pw-section pw-section--muted" id="projects" aria-labelledby="projects-heading">
    <div className="pw-container">
      <p className="pw-kicker">04 — Projects</p>
      <h2 id="projects-heading">Things I&apos;ve built</h2>
      <div className="pw-card-grid pw-card-grid--2">
        {PROJECTS.map((p, index) => (
          <article
            key={p.id}
            className={`pw-card pw-card-wrap${index === 0 ? ' pw-card--featured' : ''}`}
            style={
              index === 0
                ? { gridColumn: '1 / -1' as const }
                : undefined
            }
          >
            {index === 0 ? <span className="pw-star-badge">Featured</span> : null}
            <span
              className="pw-project-tag"
              style={{
                background: [ '#ede9fe', '#fce7f3', '#d1fae5', '#fef3c7' ][index % 4],
              }}
            >
              {p.category}
            </span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="pw-tag-row">
              {p.tags.map((t) => (
                <span key={t} className="pw-tag">
                  {t}
                </span>
              ))}
            </div>
            <a className="pw-link" href={p.url ?? '#'}>
              View project →
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const LearningSection = () => (
  <section className="pw-section" id="learning" aria-labelledby="learning-heading">
    <div className="pw-container">
      <p className="pw-kicker">05 — Learning &amp; exploration</p>
      <h2 id="learning-heading">What I&apos;m exploring</h2>
      <div className="pw-card-grid pw-card-grid--3">
        {LEARNING.map((item) => (
          <article key={item.title} className="pw-card">
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <a className="pw-link" href={item.href}>
              Read more →
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const HobbiesSection = () => (
  <section className="pw-section pw-section--muted" id="hobbies" aria-labelledby="hobbies-heading">
    <div className="pw-container">
      <p className="pw-kicker">06 — Hobbies</p>
      <h2 id="hobbies-heading">Beyond work</h2>
      <div className="pw-bento">
        {HOBBIES.map((h, i) => (
          <div
            key={h.label}
            className={`pw-bento__cell ${h.bg} ${i < 2 ? 'pw-bento__lg' : 'pw-bento__sm'}`}
          >
            <span className="pw-bento__emoji" aria-hidden>
              {h.emoji}
            </span>
            {h.label}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ContactSection = () => (
  <section className="pw-section" id="contact" aria-labelledby="contact-heading">
    <div className="pw-container">
      <p className="pw-kicker">07 — Contact</p>
      <h2 id="contact-heading" style={{ textAlign: 'center' }}>
        Let&apos;s connect
      </h2>
      <p
        className="pw-prose"
        style={{ textAlign: 'center', marginInline: 'auto', marginBottom: '2rem' }}
      >
        Whether you want to collaborate, talk AI products, or just say hi—reach out.
      </p>
      <div className="pw-contact-card">
        <div className="pw-contact-row">
          <span aria-hidden>✉️</span>
          <div>
            <strong>Email</strong>
            <br />
            <a href="mailto:maddy.chen666@gmail.com" className="pw-link" style={{ marginTop: 0 }}>
              maddy.chen666@gmail.com
            </a>
          </div>
        </div>
        <div className="pw-contact-row">
          <span aria-hidden>💼</span>
          <div>
            <strong>LinkedIn</strong>
            <br />
            <a href="https://www.linkedin.com" className="pw-link" style={{ marginTop: 0 }} target="_blank" rel="noreferrer">
              linkedin.com/in/yourprofile
            </a>
          </div>
        </div>
        <div className="pw-contact-row">
          <span aria-hidden>📄</span>
          <div>
            <strong>Resume</strong>
            <br />
            <a className="pw-link" style={{ marginTop: 0 }} href="#">
              Download PDF (add your file in /public)
            </a>
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <a className="pw-btn pw-btn--primary" href="mailto:maddy.chen666@gmail.com">
            Send a message →
          </a>
        </div>
      </div>
    </div>
  </section>
);
