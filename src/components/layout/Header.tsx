import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../../constants';

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  return (
    <header className="pw-header">
      <div className="pw-container pw-header__inner">
        <a className="pw-logo" href="#top" onClick={() => setMenuOpen(false)}>
          Maddy Chen
        </a>
        <div className={`pw-header__cluster${menuOpen ? ' pw-header__cluster--open' : ''}`}>
          <button
            type="button"
            className="pw-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="pw-primary-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
          <nav
            id="pw-primary-nav"
            className={`pw-nav${menuOpen ? ' pw-nav--open' : ''}`}
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                className="pw-nav__link"
                href={item.path}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="pw-btn pw-btn--primary pw-header__cta" href="#contact">
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
};
