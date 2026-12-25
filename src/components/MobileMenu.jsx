/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/components/_mobile-menu.scss';

export const MobileMenu = ({ routes }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const lastScrollRef = useRef(0);
  const location = useLocation();

  // Cerrar el menú automáticamente si cambia la ruta o el hash
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Cerrar con la tecla Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Equivalente en React a "Navbar Scroll Effect"
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScrollRef.current && currentScroll >= 800) {
        setIsScrolledDown(true);
      } else {
        setIsScrolledDown(false);
      }

      lastScrollRef.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (event, scrollTo) => {
    setIsMenuOpen(false);

    if (scrollTo && location.pathname === '/' && location.hash === `#${scrollTo}`) {
      event.preventDefault();
      document.getElementById(scrollTo)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header className={`mobile-nav${isScrolledDown ? ' scroll-nav' : ''}`} id="mobile-header">
      <nav className="mobile-nav__bar" aria-label="Navegación móvil">
        <NavLink
          to="/"
          className="mobile-nav__logo"
          onClick={() => setIsMenuOpen(false)}
        >
          David
        </NavLink>

        <div
          className={`mobile-nav__menu${isMenuOpen ? ' show-menu' : ''}`}
          id="nav-menu"
        >
          <ul className="mobile-nav__list">
            {routes.map((route, index) => {
              const isLast = index === routes.length - 1;
              return (
                <li key={route.to}>
                  <NavLink
                    to={route.to}
                    className={`mobile-nav__link${isLast ? ' mobile-nav__button' : ''}`}
                    onClick={(event) => handleLinkClick(event, route.scrollTo)}
                  >
                    {route.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="mobile-nav__close"
            id="nav-close"
            aria-label="Cerrar menú"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="mobile-nav__toggle"
          id="nav-toggle"
          aria-label="Abrir menú"
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
          onClick={() => setIsMenuOpen(true)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default MobileMenu;
