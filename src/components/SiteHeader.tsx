import { useState } from 'react';
import type { PageRoute } from '../lib/routes';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  announcement: string;
  isSignedIn: boolean;
  isAdmin: boolean;
  username?: string;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenSparks: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
}

export function SiteHeader({
  currentRoute,
  announcement,
  isSignedIn,
  isAdmin,
  username,
  darkMode,
  onToggleDarkMode,
  onNavigate,
  onOpenSparks,
  onOpenSearch,
  onOpenAuth,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const navItems: Array<{ route: PageRoute; label: string }> = [
    { route: '/', label: 'Home' },
    { route: '/about-us', label: 'About Us' },
    { route: '/courses', label: 'Courses' },
    { route: '/admission', label: 'Admission' },
    { route: '/blog', label: 'Blog' },
  ];

  return (
    <>
      {announcement && (
        <div
          className="text-center text-xs sm:text-sm font-semibold px-5 sm:px-8 py-2 text-white"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          {announcement}
        </div>
      )}

      <header className="sticky top-0 z-50 bg-[#FCFBF7]/95 dark:bg-[#080E0B]/95 backdrop-blur-md shadow-sm border-b border-[var(--light-border-color)] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 h-20 flex items-center justify-between gap-3 sm:gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Intech Digital Academy Home"
            data-logo="true"
            className="shrink-0 flex items-center gap-2.5 text-left whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] rounded-lg py-1"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="2"
                width="24"
                height="24"
                rx="6"
                fill="rgba(153, 173, 122, 0.28)"
                stroke="currentColor"
                className="text-[#88A568] dark:text-[#99AD7A]"
                strokeWidth="2"
              />
              <path
                d="M9 18.5V9.5M14 18.5V12.5M19 18.5V9.5L14 13.5"
                stroke="currentColor"
                className="text-[#568F59] dark:text-[#B3C692]"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm sm:text-lg font-extrabold font-heading tracking-tight text-[#4D8852] dark:text-[#99AD7A]">
              Intech Digital Academy
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-base font-semibold"
          >
            {navItems.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`py-2 transition-colors border-b-2 whitespace-nowrap ${
                    active
                      ? 'text-[var(--primary-color)] border-[var(--primary-color)]'
                      : 'text-[var(--dark-text-color)] border-transparent hover:text-[var(--primary-color)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={onOpenSparks}
              className="py-2 text-[var(--dark-text-color)] hover:text-[var(--accent-color)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <i className="fa-solid fa-bolt text-[var(--accent-color)] text-sm" aria-hidden="true" />
              <span>Daily Sparks</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search courses and modules"
              className="px-3 py-2 text-sm font-semibold text-[var(--dark-text-color)] border border-[var(--light-border-color)] rounded-[var(--button-rounded-radius)] hover:border-[var(--primary-color)] transition-colors inline-flex items-center gap-1.5"
            >
              <i className="fa-solid fa-magnifying-glass text-xs text-[var(--primary-color)]" aria-hidden="true" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] flex items-center justify-center text-[var(--dark-text-color)] hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] transition-colors"
            >
              <i className={`fa-solid ${darkMode ? 'fa-sun text-amber-400' : 'fa-moon'}`} aria-hidden="true" />
            </button>

            {isSignedIn && !isAdmin && (
              <a
                href="/portal"
                onClick={(e) => handleLinkClick(e, '/portal')}
                className={`py-2 transition-colors border-b-2 whitespace-nowrap ${
                  currentRoute === '/portal'
                    ? 'text-[var(--primary-color)] border-[var(--primary-color)]'
                    : 'text-[var(--dark-text-color)] border-transparent hover:text-[var(--primary-color)]'
                }`}
              >
                My Portal
              </a>
            )}

            {isAdmin && (
              <a
                href="/admin"
                onClick={(e) => handleLinkClick(e, '/admin')}
                className={`py-2 transition-colors border-b-2 whitespace-nowrap inline-flex items-center gap-1.5 ${
                  currentRoute === '/admin'
                    ? 'text-[var(--accent-color)] border-[var(--accent-color)]'
                    : 'text-[var(--dark-text-color)] border-transparent hover:text-[var(--accent-color)]'
                }`}
              >
                <i className="fa-solid fa-shield-halved text-xs" aria-hidden="true" />
                <span>Admin</span>
              </a>
            )}

            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-secondary-cta px-4 py-2.5 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <i className="fa-regular fa-user" aria-hidden="true" />
              <span>{username ? `@${username}` : isSignedIn ? 'Account' : 'Sign In'}</span>
            </button>

            <a
              href="/admission"
              onClick={(e) => handleLinkClick(e, '/admission')}
              className="btn-primary-cta px-6 py-3 text-base font-semibold shadow-md hover:shadow-lg whitespace-nowrap"
            >
              Claim Your Spot
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] flex items-center justify-center text-[var(--dark-text-color)]"
            >
              <i className={`fa-solid ${darkMode ? 'fa-sun text-amber-400' : 'fa-moon'}`} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search modules"
              className="w-10 h-10 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] flex items-center justify-center text-[var(--primary-color)]"
            >
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenAuth}
              aria-label={isSignedIn ? 'Open account' : 'Sign in'}
              className="px-3 h-10 rounded-[var(--button-rounded-radius)] bg-[var(--secondary-button-bg-color)] text-[var(--secondary-button-text-color)] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <i className="fa-regular fa-user" aria-hidden="true" />
              <span>{username ? `@${username}` : isSignedIn ? 'Portal' : 'Sign In'}</span>
            </button>

            <button
              type="button"
              data-landingsite-mobile-menu-toggle="true"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-11 h-11 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] text-[var(--dark-text-color)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors"
            >
              <i
                className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Menu */}
        <div
          data-landingsite-mobile-menu="true"
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } lg:hidden border-t border-[var(--light-border-color)] bg-[#FCFBF7] dark:bg-[#080E0B] px-5 sm:px-8 py-5`}
        >
          <div className="space-y-3">
            {navItems.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`block py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold ${
                    active
                      ? 'bg-[var(--secondary-button-bg-color)] text-[var(--primary-color)]'
                      : 'text-[var(--dark-text-color)] hover:bg-[var(--light-background-color)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href="/contact-us"
              onClick={(e) => handleLinkClick(e, '/contact-us')}
              className="block py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold text-[var(--dark-text-color)] hover:bg-[var(--light-background-color)]"
            >
              Contact Us
            </a>

            <a
              href="/faqs"
              onClick={(e) => handleLinkClick(e, '/faqs')}
              className="block py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold text-[var(--dark-text-color)] hover:bg-[var(--light-background-color)]"
            >
              FAQs
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSparks();
              }}
              className="w-full text-left py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold text-[var(--dark-text-color)] hover:bg-[var(--light-background-color)] flex items-center gap-2"
            >
              <i className="fa-solid fa-bolt text-[var(--accent-color)]" aria-hidden="true" />
              <span>Daily Sparks</span>
            </button>

            {isSignedIn && !isAdmin && (
              <a
                href="/portal"
                onClick={(e) => handleLinkClick(e, '/portal')}
                className="block py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold text-[var(--primary-color)] bg-[var(--light-background-color)]"
              >
                My Student Portal
              </a>
            )}

            {isAdmin && (
              <a
                href="/admin"
                onClick={(e) => handleLinkClick(e, '/admin')}
                className="block py-2.5 px-3 rounded-[var(--button-rounded-radius)] text-base font-semibold text-[var(--accent-color)] bg-[var(--light-background-color)]"
              >
                Admin Portal
              </a>
            )}

            <div className="pt-2">
              <a
                href="/admission"
                onClick={(e) => handleLinkClick(e, '/admission')}
                className="btn-primary-cta block w-full text-center px-6 py-3.5 text-base font-semibold shadow-md"
              >
                Claim Your Spot
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
