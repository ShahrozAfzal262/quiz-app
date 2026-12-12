import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { categories } from '../data/categoryInfo';

export default function Navbar({ route, onQuizLink }) {
  const [menuOpen, setMenuOpen] = useState(false); // phone menu
  const [listOpen, setListOpen] = useState(false); // MCQs dropdown
  const dropdown = useRef(null);
  const page = route[0] || 'home';

  const closeAll = () => {
    setMenuOpen(false);
    setListOpen(false);
  };

  useEffect(closeAll, [route]);

  useEffect(() => {
    const onClick = (e) => {
      if (!dropdown.current?.contains(e.target)) setListOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const link = (name, href, label) => (
    <a
      href={href}
      className={`nav-link ${page === name ? 'nav-active' : ''}`}
      aria-current={page === name ? 'page' : undefined}
      onClick={closeAll}
    >
      {label}
    </a>
  );

  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <Logo />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav id="main-nav" className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main">
          {link('home', '#/', 'Home')}
          <div className="nav-dropdown" ref={dropdown}>
            <button
              type="button"
              className={`nav-link ${page === 'mcqs' ? 'nav-active' : ''}`}
              aria-expanded={listOpen}
              onClick={() => setListOpen((o) => !o)}
            >
              MCQs <span className="caret" aria-hidden="true" />
            </button>
            {listOpen && (
              <div className="nav-menu">
                {categories.map((c) => (
                  <a key={c.slug} href={`#/mcqs/${c.slug}`} onClick={closeAll}>
                    {c.name} <small>{c.questions.length}</small>
                  </a>
                ))}
              </div>
            )}
          </div>
          {link('progress', '#/progress', 'My Progress')}
          {link('about', '#/about', 'About')}
          <a
            href="#/quiz"
            className="btn btn-primary nav-cta"
            onClick={() => { closeAll(); onQuizLink(); }}
          >
            Take Test
          </a>
        </nav>
      </div>
    </header>
  );
}
