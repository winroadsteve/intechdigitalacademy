import flyer2027Img from '../assets/images/flyer_2027_skills_1796325509314.jpg';
import flyerPhysicalImg from '../assets/images/flyer_physical_classes_1796325510637.jpg';
import flyerProofImg from '../assets/images/flyer_beyond_certificates_1796325510975.jpg';
import flyerAssetsImg from '../assets/images/flyer_digital_assets_1796325511183.jpg';
import flyerSoftwareImg from '../assets/images/flyer_software_eng_1796325513347.jpg';
import flyer5amImg from '../assets/images/flyer_5am_data_sprint_1796325514608.jpg';
import flyerWorkstationImg from '../assets/images/hero_sanctuary_academy_1796045092101.jpg';
import flyerAiWorkspaceImg from '../assets/images/ai_creator_workspace_1796219104625.jpg';
import type { FlyerTheme, PromoFlyerRecord } from '../types/academy';

export const FLYER_IMAGE_OPTIONS: Array<{
  key: string;
  label: string;
  src: string;
}> = [
  { key: 'flyer-2027', label: '2027 Digital Skills Workspace', src: flyer2027Img },
  { key: 'flyer-physical', label: 'Physical Classroom Coaching', src: flyerPhysicalImg },
  { key: 'flyer-proof', label: 'Real Portfolio & Project Desk', src: flyerProofImg },
  { key: 'flyer-assets', label: '5 Digital Skill Assets 3D', src: flyerAssetsImg },
  { key: 'flyer-software', label: 'Software Engineering Skyline', src: flyerSoftwareImg },
  { key: 'flyer-5am', label: '5:00 AM Analytics & Data Sprint', src: flyer5amImg },
  { key: 'flyer-leverage', label: 'High-Impact Office Setup', src: flyerWorkstationImg },
  { key: 'flyer-basics', label: 'Modern Creator & Office Studio', src: flyerAiWorkspaceImg },
];

export function resolveFlyerImageSrc(imageKeyOrUrl?: string): string {
  if (!imageKeyOrUrl) return flyer2027Img;
  const matched = FLYER_IMAGE_OPTIONS.find((opt) => opt.key === imageKeyOrUrl);
  if (matched) return matched.src;
  if (imageKeyOrUrl.startsWith('http://') || imageKeyOrUrl.startsWith('https://') || imageKeyOrUrl.startsWith('data:') || imageKeyOrUrl.startsWith('/')) {
    return imageKeyOrUrl;
  }
  return flyer2027Img;
}

export const FLYER_THEMES: Array<{
  id: FlyerTheme;
  label: string;
  bgStart: string;
  bgEnd: string;
  text: string;
  muted: string;
  accent: string;
}> = [
  {
    id: 'obsidian',
    label: 'Obsidian Emerald',
    bgStart: '#050807',
    bgEnd: '#0E1F19',
    text: '#F8FAFC',
    muted: '#CBD5E1',
    accent: '#10B981',
  },
  {
    id: 'emerald',
    label: 'Deep Forest',
    bgStart: '#022C22',
    bgEnd: '#064E3B',
    text: '#ECFDF5',
    muted: '#A7F3D0',
    accent: '#34D399',
  },
  {
    id: 'blueprint',
    label: 'Midnight Slate',
    bgStart: '#0B1120',
    bgEnd: '#1E293B',
    text: '#F1F5F9',
    muted: '#CBD5E1',
    accent: '#38BDF8',
  },
  {
    id: 'paper',
    label: 'Clean Daylight',
    bgStart: '#0F172A',
    bgEnd: '#1E293B',
    text: '#F8FAFC',
    muted: '#E2E8F0',
    accent: '#34D399',
  },
];

export const DEFAULT_PROMO_FLYERS: PromoFlyerRecord[] = [
  {
    flyerId: 'flyer-2027-kickoff',
    kicker: '2027 Enrollment Open',
    title: 'Make 2027 the Year You Level Up',
    body: 'A single year of focused digital training can unlock new income streams and global opportunities. Start fresh, build real momentum, and see how far you go.',
    ctaLabel: 'Start Learning in 2027',
    imageUrl: 'flyer-2027',
    theme: 'obsidian',
    isPublished: true,
    sortOrder: 1,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-physical-classes',
    kicker: 'In-Person Coaching',
    title: 'Learn Faster With Live Instructors',
    body: 'Skip endless trial-and-error. Join physical classes where instructors sit beside you, review your screen, and solve roadblocks on the spot.',
    ctaLabel: 'Join Physical Classes',
    imageUrl: 'flyer-physical',
    theme: 'emerald',
    isPublished: true,
    sortOrder: 2,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-beyond-certificates',
    kicker: 'Portfolio-First Training',
    title: 'Let Your Projects Speak Louder Than Paper',
    body: 'Certificates open a glance—real work wins the offer. Build practical projects, solve real workplace tasks, and document proof of what you can deliver.',
    ctaLabel: 'Build Real Proof',
    imageUrl: 'flyer-proof',
    theme: 'blueprint',
    isPublished: true,
    sortOrder: 3,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-skills-assets',
    kicker: 'High-Demand Skill Tracks',
    title: 'Your Digital Skills Are Your Best Assets',
    body: 'Train in fields the digital economy pays for every day: Computer Applications, Data Analysis, Graphic Design, Content Creation & Digital Marketing.',
    ctaLabel: 'Invest in Your Skills',
    imageUrl: 'flyer-assets',
    theme: 'obsidian',
    isPublished: true,
    sortOrder: 4,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-software-engineering',
    kicker: 'Borderless Career Track',
    title: 'Software Engineering Without Borders',
    body: 'Build one of the most sought-after, globally transferable careers in tech. Learn modern web engineering and solve problems companies hire for worldwide.',
    ctaLabel: 'Explore Web & Code',
    imageUrl: 'flyer-software',
    theme: 'blueprint',
    isPublished: true,
    sortOrder: 5,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-5am-data-cohort',
    kicker: '1-Month Early Cohort',
    title: '5:00 AM Data & Analytics Sprint',
    body: '90 minutes · 2 mornings a week · 4 weeks. Master Analytics, MS Excel, SQL, Databases, Power BI & Python before the rest of the city wakes up.',
    ctaLabel: 'Claim a 5 AM Spot',
    imageUrl: 'flyer-5am',
    theme: 'obsidian',
    isPublished: true,
    sortOrder: 6,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-career-leverage',
    kicker: 'High-Value Talent Edge',
    title: 'Become the Hire Companies Rely On',
    body: 'Master Excel, reply fast, solve problems independently, focus on the 20% that drives 80% of results, and pitch revenue-growing ideas.',
    ctaLabel: 'Build Career Leverage',
    imageUrl: 'flyer-leverage',
    theme: 'emerald',
    isPublished: true,
    sortOrder: 7,
    updatedBy: 'system',
  },
  {
    flyerId: 'flyer-workplace-basics',
    kicker: 'Essential Foundations',
    title: 'Master the Core Skills Needed Anywhere',
    body: 'Excel & PowerPoint fluency, clear writing, confident speaking, and sharp number sense—the universal career foundation that sets you apart.',
    ctaLabel: 'Start With Course 01',
    imageUrl: 'flyer-basics',
    theme: 'paper',
    isPublished: true,
    sortOrder: 8,
    updatedBy: 'system',
  },
];

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function renderPromoFlyerPng(
  canvas: HTMLCanvasElement,
  flyer: Pick<PromoFlyerRecord, 'kicker' | 'title' | 'body' | 'ctaLabel' | 'theme' | 'imageUrl'>
): Promise<string> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const theme = FLYER_THEMES.find((t) => t.id === flyer.theme) ?? FLYER_THEMES[0];
  const size = 1080;
  canvas.width = size;
  canvas.height = size;

  // Base backdrop gradient
  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, theme.bgStart);
  baseGrad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Full-bleed artwork image (cover crop)
  const resolvedSrc = resolveFlyerImageSrc(flyer.imageUrl);
  const img = await loadImage(resolvedSrc);
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (size - drawW) / 2;
    const dy = (size - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  // Top & Bottom contrast scrim for legible editorial ad typography
  const topScrim = ctx.createLinearGradient(0, 0, 0, 320);
  topScrim.addColorStop(0, 'rgba(5, 8, 7, 0.85)');
  topScrim.addColorStop(1, 'rgba(5, 8, 7, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, size, 320);

  const bottomScrim = ctx.createLinearGradient(0, 380, 0, size);
  bottomScrim.addColorStop(0, 'rgba(5, 8, 7, 0)');
  bottomScrim.addColorStop(0.38, 'rgba(5, 8, 7, 0.78)');
  bottomScrim.addColorStop(1, 'rgba(5, 8, 7, 0.96)');
  ctx.fillStyle = bottomScrim;
  ctx.fillRect(0, 380, size, size - 380);

  // Subtle architectural frame
  ctx.strokeStyle = theme.accent;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 3;
  ctx.strokeRect(44, 44, size - 88, size - 88);
  ctx.globalAlpha = 1;

  const padX = 84;
  const maxWidth = size - padX * 2;

  // Top brand & campaign kicker
  ctx.fillStyle = theme.accent;
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `INTECH DIGITAL ACADEMY  ·  ${(flyer.kicker || '2027 CAMPAIGN').toUpperCase()}`,
    padX,
    108
  );

  // Calculate bottom ad block layout upward from bottom CTA
  ctx.font = '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
  const titleLines = wrapTextLines(ctx, flyer.title || 'Intech Digital Academy', maxWidth).slice(0, 2);

  ctx.font = '500 28px "DM Sans", system-ui, sans-serif';
  const bodyLines = wrapTextLines(ctx, flyer.body.replace(/\s+/g, ' ').trim(), maxWidth).slice(0, 4);

  const ctaY = size - 86;
  const bodyHeight = bodyLines.length * 40;
  const titleHeight = titleLines.length * 64;
  const startY = ctaY - 62 - bodyHeight - 24 - titleHeight;

  // Headline
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
  let y = startY;
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += 64;
  }

  y += 10;
  ctx.fillStyle = theme.muted;
  ctx.font = '500 28px "DM Sans", system-ui, sans-serif';
  for (const line of bodyLines) {
    ctx.fillText(line, padX, y);
    y += 40;
  }

  // Accent bar + CTA pill-free editorial footer
  ctx.fillStyle = theme.accent;
  ctx.fillRect(padX, ctaY - 40, 88, 4);

  ctx.fillStyle = theme.accent;
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `${flyer.ctaLabel || 'Enroll Today'}  →  Intech Digital Academy`,
    padX,
    ctaY
  );

  return canvas.toDataURL('image/png');
}
