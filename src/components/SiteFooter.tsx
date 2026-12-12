import type { PageRoute } from '../lib/routes';

interface SiteFooterProps {
  whatsappUrl: string;
  isSignedIn: boolean;
  isAdmin: boolean;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenSparks: () => void;
}

export function SiteFooter({
  whatsappUrl,
  isSignedIn,
  isAdmin,
  onNavigate,
  onOpenSparks,
}: SiteFooterProps) {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer
      className="pt-14 sm:pt-16 pb-8 text-[var(--light-text-color)]"
      style={{ backgroundColor: 'var(--dark-background-color)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="Intech Digital Academy Home"
              data-logo="true"
              className="inline-flex items-center gap-2.5 text-left whitespace-nowrap py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent4-color)] rounded-lg"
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
                  fill="rgba(102, 187, 106, 0.22)"
                  stroke="#66BB6A"
                  strokeWidth="2"
                />
                <path
                  d="M9 18.5V9.5M14 18.5V12.5M19 18.5V9.5L14 13.5"
                  stroke="#86EFAC"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-lg font-extrabold font-heading tracking-tight text-[#81C784]">
                Intech Digital Academy
              </span>
            </a>

            <p className="text-sm text-gray-300 leading-relaxed">
              Empowering individuals in Jos &amp; Lagos with essential digital skills for the
              modern workplace. Your success is our mission.
            </p>

            <div className="flex items-center gap-3">
              {[
                {
                  href: whatsappUrl || 'https://facebook.com',
                  icon: 'fa-brands fa-facebook-f',
                  label: 'Facebook',
                },
                {
                  href: 'https://x.com',
                  icon: 'fa-brands fa-x-twitter',
                  label: 'Twitter',
                },
                {
                  href: 'https://instagram.com',
                  icon: 'fa-brands fa-instagram',
                  label: 'Instagram',
                },
                {
                  href: 'https://linkedin.com',
                  icon: 'fa-brands fa-linkedin-in',
                  label: 'LinkedIn',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full tint-primary-20 text-[var(--accent3-color)] flex items-center justify-center hover:bg-[var(--primary-color)] hover:text-white hover:scale-110 transition-all duration-200"
                >
                  <i className={social.icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-heading text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { route: '/' as PageRoute, label: 'Home' },
                { route: '/about-us' as PageRoute, label: 'About Us' },
                { route: '/courses' as PageRoute, label: 'Courses' },
                { route: '/admission' as PageRoute, label: 'Admission' },
                { route: '/blog' as PageRoute, label: 'Blog' },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(e, link.route)}
                    className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                  >
                    <i
                      className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-heading text-white">Resources</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/contact-us"
                  onClick={(e) => handleLink(e, '/contact-us')}
                  className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                >
                  <i
                    className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                    aria-hidden="true"
                  />
                  <span>Contact Us</span>
                </a>
              </li>
              <li>
                <a
                  href="/faqs"
                  onClick={(e) => handleLink(e, '/faqs')}
                  className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                >
                  <i
                    className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                    aria-hidden="true"
                  />
                  <span>FAQs</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSparks}
                  className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                >
                  <i
                    className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                    aria-hidden="true"
                  />
                  <span>Daily Career Sparks</span>
                </button>
              </li>
              {isSignedIn && !isAdmin && (
                <li>
                  <a
                    href="/portal"
                    onClick={(e) => handleLink(e, '/portal')}
                    className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                  >
                    <i
                      className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                      aria-hidden="true"
                    />
                    <span>Student Portal</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[var(--accent3-color)] transition-colors inline-flex items-center gap-2"
                >
                  <i
                    className="fa-solid fa-chevron-right text-[10px] text-[var(--accent-color)]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Study Group</span>
                </a>
              </li>
              {isAdmin && (
                <li>
                  <a
                    href="/admin"
                    onClick={(e) => handleLink(e, '/admin')}
                    className="text-gray-400 hover:text-[var(--accent-color)] transition-colors inline-flex items-center gap-2"
                  >
                    <i
                      className="fa-solid fa-shield-halved text-[10px] text-[var(--accent-color)]"
                      aria-hidden="true"
                    />
                    <span>Admin Console</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-heading text-white">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <i
                  className="fa-solid fa-location-dot text-[var(--accent-color)] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Jos, Plateau State &amp; Lagos, Nigeria (Physical Centers &amp; Live Online)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <i
                  className="fa-solid fa-phone text-[var(--accent-color)] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+2348141824946"
                  className="hover:text-[var(--accent3-color)] transition-colors"
                >
                  +234 814 182 4946
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i
                  className="fa-solid fa-envelope text-[var(--accent-color)] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:admissions@intechdigitalacademy.ng"
                  className="hover:text-[var(--accent3-color)] transition-colors break-all"
                >
                  admissions@intechdigitalacademy.ng
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 border-t text-center text-sm text-gray-400"
          style={{ borderColor: 'var(--dark-border-color)' }}
        >
          &copy; 2025–2027 Intech Digital Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
