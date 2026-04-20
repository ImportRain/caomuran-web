import { NavLink, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

const navItems = [
  { to: '/', label: '首页', end: true },
  { to: '/culture', label: '草木染文化' },
  { to: '/gallery', label: '作品画廊' },
  { to: '/project', label: '公益项目' },
  { to: '/about', label: '关于我们' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30">
              <circle cx="16" cy="16" r="15" fill="#6B8E4E" />
              <path
                d="M16 7c-3 4-5 7-5 10a5 5 0 0 0 10 0c0-3-2-6-5-10z"
                fill="#F5F0E8"
              />
            </svg>
          </span>
          <span className="nav__title">
            <strong>草木有染</strong>
            <small>非遗文化传承平台</small>
          </span>
        </Link>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`nav__list ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav__item ${isActive ? 'is-active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
