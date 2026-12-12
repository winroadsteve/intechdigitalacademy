export type PageRoute =
  | '/'
  | '/courses'
  | '/about-us'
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
      'Master practical digital skills at Intech Digital Academy in Jos & Lagos, Nigeria. Learn Microsoft Excel, Word, PowerPoint, Computers, Cybersecurity, Web Development, and AI Training.',
  },
  '/courses': {
    title: 'Courses & Interactive Labs | Intech Digital Academy',
    description:
      'Explore all 7 hands-on digital skill courses at Intech Digital Academy: Microsoft Excel, MS Office, Computer Basics, Cybersecurity, Responsive Web Design, and AI Training.',
  },
  '/about-us': {
    title: 'About Us | Intech Digital Academy',
    description:
      'Learn how Intech Digital Academy trains students, job seekers, and working professionals across Jos, Plateau State, and Lagos, Nigeria.',
  },
  '/admission': {
    title: 'Admission & Cohort Registration | Intech Digital Academy',
    description:
      'Claim your spot in our upcoming morning, afternoon, or weekend cohorts in Jos, Lagos, or live online.',
  },
  '/contact-us': {
    title: 'Contact Us | Intech Digital Academy',
    description:
      'Visit our Jos and Lagos training centers or reach our admissions team by phone, email, or WhatsApp.',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | Intech Digital Academy',
    description:
      'Answers to common questions about schedules, beginner requirements, hands-on labs, certification, and fees at Intech Digital Academy.',
  },
  '/blog': {
    title: 'Digital Skills Blog & Daily Sparks | Intech Digital Academy',
    description:
      'Practical tutorials, career tips, and daily digital sparks across Excel, Microsoft Office, Cybersecurity, Web Dev, and AI.',
  },
  '/portal': {
    title: 'Student Portal | Intech Digital Academy',
    description:
      'Track your lesson progress, XP streaks, graded test scores, certificates, and saved Daily Sparks.',
  },
  '/admin': {
    title: 'Admin Console | Intech Digital Academy',
    description:
      'Manage Intech Digital Academy cohorts, announcements, promo flyers, testimonials, and student records.',
  },
};

export function normalizePathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
      return '/';
    case '/courses':
      return '/courses';
    case '/about-us':
      return '/about-us';
    case '/admission':
      return '/admission';
    case '/contact-us':
      return '/contact-us';
    case '/faqs':
      return '/faqs';
    case '/blog':
      return '/blog';
    case '/portal':
      return '/portal';
    case '/admin':
      return '/admin';
    default:
      return '/';
  }
}
