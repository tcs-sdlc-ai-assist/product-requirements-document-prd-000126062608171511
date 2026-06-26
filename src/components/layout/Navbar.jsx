import { useState, useCallback } from 'react';
import { Link, NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getAvatar } from '../../utils/avatarFactory';
import ThemeToggle from '../shared/ThemeToggle';
import { Button } from '../shared/Button';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-pill text-sm font-medium transition-colors duration-normal ${
    isActive
      ? 'bg-primary-500/15 text-primary-600 dark:text-primary-400'
      : 'text-foreground-muted hover:text-foreground hover:bg-surface-raised/50'
  }`;

export default function Navbar({ session, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const isAdmin = session?.role === 'admin';

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border/50 transition-colors duration-normal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground no-underline hover:no-underline"
          >
            <span className="bg-gradient-to-br from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              BlogSphere
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {session ? (
              <>
                <NavLink to="/" className={navLinkClass} end>
                  Home
                </NavLink>
                <NavLink to="/blogs" className={navLinkClass}>
                  Blogs
                </NavLink>
                {isAdmin && (
                  <>
                    <NavLink to="/admin" className={navLinkClass}>
                      Dashboard
                    </NavLink>
                    <NavLink to="/users" className={navLinkClass}>
                      Users
                    </NavLink>
                  </>
                )}
              </>
            ) : null}
          </div>

          {/* Desktop right section */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <ThemeToggle />

            {session ? (
              <div className="flex items-center gap-3">
                {/* Avatar chip */}
                <div className="flex items-center gap-2 rounded-pill bg-surface-raised/80 backdrop-blur border border-border/50 px-3 py-1.5">
                  <span className="text-lg leading-none" aria-hidden="true">
                    {getAvatar(session.role)}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {session.username}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger + theme toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={toggleMobile}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-raised/80 p-2 text-foreground backdrop-blur transition-all duration-normal hover:shadow-elevation-1 focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {mobileOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="border-t border-border/50 bg-surface/95 backdrop-blur-md md:hidden animate-fade-in">
          <div className="space-y-1 px-4 py-3">
            {session ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                  onClick={closeMobile}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/blogs"
                  className={navLinkClass}
                  onClick={closeMobile}
                >
                  Blogs
                </NavLink>
                {isAdmin && (
                  <>
                    <NavLink
                      to="/admin"
                      className={navLinkClass}
                      onClick={closeMobile}
                    >
                      Dashboard
                    </NavLink>
                    <NavLink
                      to="/users"
                      className={navLinkClass}
                      onClick={closeMobile}
                    >
                      Users
                    </NavLink>
                  </>
                )}

                {/* Mobile avatar chip */}
                <div className="flex items-center gap-2 rounded-pill bg-surface-raised/80 backdrop-blur border border-border/50 px-3 py-2 mt-2">
                  <span className="text-lg leading-none" aria-hidden="true">
                    {getAvatar(session.role)}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {session.username}
                  </span>
                </div>

                <div className="pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onLogout();
                      closeMobile();
                    }}
                    className="w-full"
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block no-underline"
                  onClick={closeMobile}
                >
                  <Button variant="ghost" size="sm" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link
                  to="/register"
                  className="block no-underline"
                  onClick={closeMobile}
                >
                  <Button variant="primary" size="sm" className="w-full">
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

Navbar.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
    avatar: PropTypes.string,
  }),
  onLogout: PropTypes.func.isRequired,
};

Navbar.defaultProps = {
  session: null,
};
