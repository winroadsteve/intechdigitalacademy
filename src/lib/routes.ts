export type PageRoute =
  | '/'
  | '/about-us'
  | '/courses'
  | '/admission'
  | '/contact-us'
  | '/faqs'
  | '/blog'
  | '/portal'
  | '/admin';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<PageRoute, RouteMeta> = {
  '/': {
    title: 'Intech Digital Academy - Computer Training School in Jos & Lagos',
    description:
      'Master practical digital skills at Intech Digital Academy in Jos & Lagos, Nigeria. Learn Microsoft Excel, Word, PowerPoint, Computers, Cybersecurity, Web Dev, and AI.',
  },
  '/about-us': {
    title: 'About Us - Intech Digital Academy Jos & Lagos',
    description:
      'Discover how Intech Digital Academy equips students and working professionals in Jos and Lagos with practical, career-ready digital skills.',
  },
  '/courses': {
    title: 'Courses & Interactive Labs - Intech Digital Academy',
    description:
      'Explore practical courses in Microsoft Excel, Word, PowerPoint, AI Training, Computers, Cybersecurity, and Web Development with hands-on labs and practice tests.',
  },
  '/admission': {
    title: 'Admission & Claim Your Spot - Intech Digital Academy',
    description:
      'Apply for upcoming weekday, weekend, or online classes at Intech Digital Academy in Jos and Lagos, Nigeria.',
  },
  '/contact-us': {
    title: 'Contact Us - Intech Digital Academy Jos & Lagos',
    description:
      'Reach our admissions team in Jos and Lagos, Nigeria. Visit our training centers, call, or send us a direct message.',
  },
  '/faqs': {
    title: 'Frequently Asked Questions - Intech Digital Academy',
    description:
      'Find answers about course schedules, fees, online and physical classes in Jos and Lagos, practice labs, and certificates.',
  },
  '/blog': {
    title: 'Digital Skills Blog & Daily Sparks - Intech Digital Academy',
    description:
      'Career guides, Microsoft Office tips, Excel analytics breakdowns, and fresh AI-curated Daily Sparks from Intech Digital Academy.',
  },
  '/portal': {
    title: 'Student Portal - Intech Digital Academy',
    description:
      'Track your course scores, study progress, payment receipts, promo flyers, and student testimonial at Intech Digital Academy.',
  },
  '/admin': {
    title: 'Admin Dashboard - Intech Digital Academy',
    description:
      'Manage students, test attempts, announcements, admission inquiries, class videos, and flyers.',
  },
};

export function normalizePathname(pathname: string): PageRoute {
  const clean = (pathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const lower = clean.toLowerCase();
  if (lower === '/about-us' || lower === '/about') return '/about-us';
  if (lower === '/courses') return '/courses';
  if (lower === '/admission' || lower === '/admissions') return '/admission';
  if (lower === '/contact-us' || lower === '/contact') return '/contact-us';
  if (lower === '/faqs' || lower === '/faq') return '/faqs';
  if (lower === '/blog' || lower === '/sparks') return '/blog';
  if (lower === '/portal') return '/portal';
  if (lower === '/admin') return '/admin';
  return '/';
}
