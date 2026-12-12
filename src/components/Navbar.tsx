import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { ChurchCrest } from './ChurchCrest';
import { churchInfo } from '../data/churchInfo';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Messages & Events', to: '/messages' },
  { label: 'Resources', to: '/resources' },
  { label: 'About', to: '/about' },
] as const;

export function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close drawer when route changes
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  // Handle Escape key & body scroll lock when drawer is open
  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label={`${churchInfo.name} — Home`}>
          <ChurchCrest variant="light" size={50} className="navbar__crest" />
          <span className="navbar__brand-text">
            <span className="navbar__title">Bukangliwayway Baptist Church</span>
            <span className="navbar__tagline">{churchInfo.brandTheme}</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' navbar__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="navbar__menu-btn"
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setIsDrawerOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      {isDrawerOpen && (
        <>
          <div
            className="navbar__backdrop"
            aria-hidden="true"
            onClick={handleCloseDrawer}
          />
          <div
            id="mobile-navigation-drawer"
            className="navbar__drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="navbar__drawer-header">
              <span className="navbar__drawer-title">Menu</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="navbar__menu-btn"
                aria-label="Close navigation menu"
                onClick={handleCloseDrawer}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links">
              <ul className="navbar__drawer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `navbar__drawer-link${isActive ? ' navbar__drawer-link--active' : ''}`
                      }
                      onClick={() => setIsDrawerOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="navbar__drawer-footer">
              <div>{churchInfo.brandTheme}</div>
              <div className="navbar__drawer-verse">
                {churchInfo.scriptures.main.reference}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
