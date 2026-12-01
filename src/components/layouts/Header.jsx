import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const { lang, theme, toggleLang, toggleTheme, t, scrollProgress } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
      isActive ? 'bg-soft text-accent font-semibold' : 'hover:text-accent'
    }`;

  return (
    <>
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-siggraph-grad origin-left z-[60] pointer-events-none"
      />
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-xl border-b border-line py-3 shadow-sm'
            : 'py-5'
        }`}
      >
        <div className="wrap flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Bogotá ACM SIGGRAPH">
            <img src="/assets/brand/logo.png" alt="" width="44" height="44" className="w-11 h-11 object-contain" />
            <span className="flex flex-col leading-none">
              <strong className="text-base font-extrabold tracking-tight">BOGOTÁ</strong>
              <small className="text-[0.68rem] tracking-[0.14em] text-muted font-semibold mt-0.5">
                ACM SIGGRAPH
              </small>
            </span>
          </Link>

          <nav
            className={`${
              menuOpen
                ? 'fixed inset-x-4 top-20 flex flex-col gap-2 bg-surface border border-line rounded-card p-5 shadow-2xl'
                : 'hidden md:flex items-center gap-2'
            }`}
            aria-label="Principal"
          >
            <NavLink to="/eventos" className={navClass} onClick={() => setMenuOpen(false)}>
              {t('Eventos', 'Events')}
            </NavLink>
            <NavLink to="/archivo" className={navClass} onClick={() => setMenuOpen(false)}>
              {t('10 años', '10 years')}
            </NavLink>
            <Link
              to="/eventos#caf"
              className="px-3.5 py-1.5 rounded-full text-sm font-medium hover:text-accent transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              CAF
            </Link>
            <NavLink to="/equipo" className={navClass} onClick={() => setMenuOpen(false)}>
              {t('Nosotros', 'About us')}
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={toggleLang} className="chip-btn" type="button">
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              onClick={toggleTheme}
              className="chip-btn w-10 px-0"
              type="button"
              aria-label={t('Cambiar tema', 'Toggle theme')}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="chip-btn w-10 px-0 md:hidden"
              type="button"
              aria-expanded={menuOpen}
              aria-label={t('Menú', 'Menu')}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
