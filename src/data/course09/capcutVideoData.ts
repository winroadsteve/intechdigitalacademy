import type { CourseModuleData } from '../../types/academy';
import { VIDEO_MOD_1_SET_A, VIDEO_MOD_1_SET_B } from './module1Questions';
import { VIDEO_MOD_2_SET_A, VIDEO_MOD_2_SET_B } from './module2Questions';
import { VIDEO_MOD_3_SET_A, VIDEO_MOD_3_SET_B } from './module3Questions';
import { VIDEO_MOD_4_SET_A, VIDEO_MOD_4_SET_B } from './module4Questions';
import { VIDEO_MOD_5_SET_A, VIDEO_MOD_5_SET_B } from './module5Questions';
import { CAPCUT_VIDEO_MODULE_SLIDES } from './capcutSlides';

export const COURSE_09_INFO = {
  code: 'Best Seller · Video Editing & CapCut',
  title: 'Video Editing & CapCut Edit Mastery (Mobile, Desktop & Paid Ads)',
  subtitle:
    'Complete 110-slide illustrated CapCut & commercial editing curriculum with Instructor Notes, interactive 16-project CapCut Studio practice labs, A-Roll/J-Cut rhythms, -14 LUFS sound design, Safe-Zone kinetic captions, Rec.709 color grading, masks, viral hooks & H.264 agency delivery + 500 exam questions.',
  totalModules: 5,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 500,
};

export const COURSE_09_MODULES: CourseModuleData[] = [
  {
    id: 'course09-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'Editing Foundations, CapCut Interface, Frame Rates & Precision Cuts',
    subtitle:
      'Story rhythm, 9:16/16:9/4:5 aspect ratios, 24/30/60fps slow-mo physics, Safe Zones, Q/W ripple cutting, J-Cuts/L-Cuts, B-Roll cutaways & speed ramps.',
    learningObjectives: [
      'Configure timelines cleanly for 9:16 Reels/Shorts, 16:9 YouTube, 4:5 Feed, and match 24/30/60fps capture physics for smooth 0.5x slow motion.',
      'Strip frame-zero hesitation, eliminate accidental black timeline flashes via Main Track Magnet, and assemble tight Q/W Radio Cuts.',
      'Connect scenes invisibly using audio-first J-Cuts, trailing L-Cuts, purposeful B-Roll layering on V2, and speed-ramped motion curves.',
      'Master keyboard shortcuts, Compound Clips, Keyframe ease curves, and Stage 1 timeline challenges in the interactive CapCut Studio.',
    ],
    sections: CAPCUT_VIDEO_MODULE_SLIDES['course09-mod-1'],
    setA: VIDEO_MOD_1_SET_A,
    setB: VIDEO_MOD_1_SET_B,
  },
  {
    id: 'course09-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 2,
    title: 'Audio Engineering, Sound Design, Auto-Captions & Kinetic Typography',
    subtitle:
      'Loudness Normalization (-14 LUFS), -20dB music ducking, Vocal Isolation, commercial ad-safe licensing, layered SFX, beat markers & Safe-Zone kinetic subtitles.',
    learningObjectives: [
      'Isolate harsh room hum, normalize spoken dialogue cleanly to -14 LUFS, and duck music tracks between -24 dB and -18 dB under voice.',
      'Eliminate copyright strike risks across paid ads by sourcing commercial-safe tracks and layering tactile Whoosh, Pop, and Riser SFX.',
      'Cut effortlessly on musical beat drops using timeline markers and polish voiceover-first workflows with crisp external mic clarity.',
      'Generate, proofread, style, and position bold readable kinetic Auto Captions strictly inside TikTok/IG/Shorts UI Safe Zones.',
    ],
    sections: CAPCUT_VIDEO_MODULE_SLIDES['course09-mod-2'],
    setA: VIDEO_MOD_2_SET_A,
    setB: VIDEO_MOD_2_SET_B,
  },
  {
    id: 'course09-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 3,
    title: 'Color Correction, LUTs, Masks, Blending Modes & Visual Compositing',
    subtitle:
      'Correction before Grading, Adjustment Layer hierarchy (above/below logos), HSL skin protection, 30% LUT blending, Split Masks, Chroma Key, Screen/Multiply & Privacy Blur.',
    learningObjectives: [
      'Neutralize exposure, highlights, shadows, white balance (Temp/Tint), and diverse skin tones before layering gentle 25%–45% LUT grades.',
      'Organize clean multi-track stacks placing Adjustment Layers strictly BELOW pure white client logos and brand callout graphics.',
      'Construct seamless Pass-By Mask Wipes, Tripod Clone Splits, Chroma Key / Auto Cutout composites, and Screen/Multiply alpha overlays.',
      'Bring static screenshots alive with Ken Burns keyframes, protect sensitive PII using tracked Mosaic Blur, and pass Stage 3 Studio QA.',
    ],
    sections: CAPCUT_VIDEO_MODULE_SLIDES['course09-mod-3'],
    setA: VIDEO_MOD_3_SET_A,
    setB: VIDEO_MOD_3_SET_B,
  },
  {
    id: 'course09-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 4,
    title: 'Short-Form Hooks, Paid Video Ads, Retention Pacing & Client Delivery',
    subtitle:
      '0–3s 3-Layer Hooks, 2–4s micro-resets, infinite loops, 3-Hook Ad Batches (Course 08), 16:9 YouTube structures, H.264 exports, Frame.io & freelance retainers.',
    learningObjectives: [
      'Engineer high-retention 0–3s Visual + Text + Spoken Hooks, 2–4s pacing resets, and seamless replay loops above 65%–75% hold rates.',
      'Assemble modular 3-Hook direct-response Video Ads tailored for YouTube, Meta, and TikTok paid campaigns alongside Course 08 analytics.',
      'Craft mobile-legible software tutorials, documentary highlighter stacks, click-worthy thumbnails, and sharp 1080p H.264 High Bitrate exports.',
      'Streamline Frame.io timestamp reviews, lossless Google Drive handoffs, batch production, spec portfolios, and high-margin monthly retainers.',
    ],
    sections: CAPCUT_VIDEO_MODULE_SLIDES['course09-mod-4'],
    setA: VIDEO_MOD_4_SET_A,
    setB: VIDEO_MOD_4_SET_B,
  },
  {
    id: 'course09-mod-5',
    romanNumeral: 'V',
    moduleNumber: 5,
    pageRef: 5,
    title: 'AI Editing Workflows, Multi-Cam Sync, Motion Graphs & Final Certification QC',
    subtitle:
      'Text-Based Transcript cutting, subtle Relight, 2-Camera podcast switching, Ease-Out/Ease-In graphs, 1->8 Repurposing, Storage hygiene & 12-Point QC.',
    learningObjectives: [
      'Accelerate long interview rough cuts 5x using AI Transcript Text Editing and gentle facial Relight while keeping human storytelling taste intact.',
      'Sync 2-Camera interviews cleanly using waveforms, slice reaction J-cuts, and color-match master angles prior to cutting.',
      'Choreograph custom progress bars, animated stat cards, brand font kits, and physical Ease-Out/Ease-In velocity curves.',
      'Execute 12-Point Pre-Export QC inspections, verify final .mp4 renders end-to-end, and complete all 4 CapCut Studio Capstones.',
    ],
    sections: CAPCUT_VIDEO_MODULE_SLIDES['course09-mod-5'],
    setA: VIDEO_MOD_5_SET_A,
    setB: VIDEO_MOD_5_SET_B,
  },
];
