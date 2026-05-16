const Squiggle = () => (
  <svg className="pw-squiggle" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path
      d="M2 10C35.5 -2.5 76 6 102 6C135 6 166 -2 198 10"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const Hero = () => {
  return (
    <section className="pw-hero" id="top" aria-labelledby="hero-heading">
      <div className="pw-hero__glow pw-hero__glow--y" />
      <div className="pw-hero__glow pw-hero__glow--p" />
      <div className="pw-container pw-hero__grid pw-hero-fade">
        <div>
          <div className="pw-eyebrow">
            <span className="pw-eyebrow__dot" />
            Portfolio · AI PM
          </div>
          <h1 id="hero-heading" className="pw-display">
            <span className="pw-title-wrap">
              Hi, I&apos;m Maddy Chen
              <Squiggle />
            </span>
            <span className="pw-display__cn">陈梦颖</span>
          </h1>
          <p className="pw-subtitle">AI Product Manager</p>
          <p className="pw-lead">
            Bridging complex machine learning with intuitive experiences. I ship AI-powered products that
            solve real problems—with clarity, empathy, and a bit of geometric fun.
          </p>
          <div className="pw-hero__actions">
            <a className="pw-btn pw-btn--primary" href="#contact">
              Download Resume
            </a>
            <a className="pw-btn pw-btn--ghost" href="#contact">
              How to find me
            </a>
          </div>
        </div>
        <div className="pw-hero__visual">
          <div className="pw-deco pw-deco--star" aria-hidden>
            ★
          </div>
          <div className="pw-deco pw-deco--bulb" aria-hidden>
            ✦
          </div>
          <div className="pw-avatar" aria-label="Maddy Chen initials">
            MC
          </div>
          <div className="pw-avatar__badge">AI PM · Builder · Thinker</div>
        </div>
      </div>
    </section>
  );
};
