import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL } from '../../data/personal';
import './Navbar.css';

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 40);

      const sections = ['about', 'projects', 'skills', 'experience', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${isCompact ? 'navbar--compact' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#hero"
            className="navbar__logo"
            onClick={(e) => handleLinkClick(e, 'hero')}
          >
            <span className="navbar__logo-short">{PERSONAL.brandShort}</span>
            <span>— {PERSONAL.brandName}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {PERSONAL.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${activeId === item.id ? 'navbar__link--active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="navbar__cta"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span>CONTACT</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="navbar__drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button
            type="button"
            className="navbar__drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>

          <ul className="navbar__drawer-list">
            {[...PERSONAL.navItems, { id: 'contact', label: 'CONTACT' }].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="navbar__drawer-link"
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={22} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
