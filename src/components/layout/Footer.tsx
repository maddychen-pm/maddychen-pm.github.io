import { SITE_META } from '../../constants';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="pw-footer">
      <div className="pw-container pw-footer__inner">
        <div className="pw-footer__brand">{SITE_META.title}</div>
        <div className="pw-footer__links">
          <a href="mailto:maddy.chen666@gmail.com">Email</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="#contact">Resume</a>
        </div>
        <p className="pw-footer__copy">
          © {year} Maddy Chen · Built with care (and a little geometry)
        </p>
      </div>
    </footer>
  );
};
