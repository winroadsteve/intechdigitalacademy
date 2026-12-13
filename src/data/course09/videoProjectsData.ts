export interface VideoEditConfig {
  aspectRatio: '9:16' | '16:9' | '1:1' | '4:5';
  timelineFps: 24 | 30 | 60;
  slowMoClipFps: 24 | 60;
  slowMoSpeed: 1.0 | 0.5;
  opticalFlowOn: boolean;
  deadSilenceTrimmed: boolean;
  blackGapsRemoved: boolean;
  jCutApplied: boolean;
  safeZoneGuidesOn: boolean;
  captionStyle: 'none' | 'tiny_bottom' | 'bold_safe_kinetic';
  voiceLoudnessNormalized: boolean;
  musicBedDb: number; // -30 to 0
  sfxLayerOn: boolean;
  musicCommercialSafe: boolean;
  adjustmentLayerOrder: 'above_text' | 'below_text';
  exposureAdj: number; // -20 to +20
  contrastAdj: number; // -20 to +20
  saturationAdj: number; // -20 to +35
  lutStrengthPct: number; // 0 to 100
  exportResolution: '720p' | '1080p' | '4k';
  exportCodec: 'h264' | 'hevc';
  exportBitrate: 'low' | 'high';
  deliveryMethod: 'whatsapp_video' | 'google_drive';
}

export interface VideoCheckRule {
  label: string;
  test: (cfg: VideoEditConfig) => boolean;
}

export interface VideoPracticeProject {
  id: string;
  stage: 1 | 2 | 3 | 4;
  kind: 'challenge' | 'capstone';
  number: number;
  title: string;
  brief: string;
  goalSummary: string;
  hint: string;
  xpReward: number;
  starter: VideoEditConfig;
  checks: VideoCheckRule[];
}

export const VIDEO_LAB_STAGES: { stage: 1 | 2 | 3 | 4; label: string; subtitle: string }[] = [
  { stage: 1, label: 'Stage 1 · Ratio & Timeline Cuts', subtitle: 'Challenges 1–4 + Capstone 1' },
  { stage: 2, label: 'Stage 2 · Audio & Captions', subtitle: 'Challenges 5–8 + Capstone 2' },
  { stage: 3, label: 'Stage 3 · Color, Masks & Speed', subtitle: 'Challenges 9–10 + Capstone 3' },
  { stage: 4, label: 'Stage 4 · Export & Client Delivery', subtitle: 'Challenges 11–12 + Capstone 4' },
];

const DEFAULT_VIDEO_BASE: VideoEditConfig = {
  aspectRatio: '16:9',
  timelineFps: 30,
  slowMoClipFps: 24,
  slowMoSpeed: 1.0,
  opticalFlowOn: false,
  deadSilenceTrimmed: false,
  blackGapsRemoved: false,
  jCutApplied: false,
  safeZoneGuidesOn: false,
  captionStyle: 'none',
  voiceLoudnessNormalized: false,
  musicBedDb: -4,
  sfxLayerOn: false,
  musicCommercialSafe: false,
  adjustmentLayerOrder: 'above_text',
  exposureAdj: -10,
  contrastAdj: -5,
  saturationAdj: 30,
  lutStrengthPct: 100,
  exportResolution: '720p',
  exportCodec: 'hevc',
  exportBitrate: 'low',
  deliveryMethod: 'whatsapp_video',
};

export const VIDEO_PRACTICE_PROJECTS: VideoPracticeProject[] = [
  {
    id: 'vid-ch-01',
    stage: 1,
    kind: 'challenge',
    number: 1,
    title: 'Challenge 01: Configure 9:16 Vertical Canvas & Safe Zones',
    brief: 'A TikTok & YouTube Shorts client sent horizontal 16:9 clips. Prepare a proper vertical canvas with UI protection.',
    goalSummary: 'Switch Aspect Ratio to `9:16`, set FPS to `30` (or `60`), and enable Safe Zone Guides.',
    hint: 'Choose `9:16 Vertical` -> FPS `30` -> Toggle `Safe Zone Guides ON`.',
    xpReward: 25,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '16:9', safeZoneGuidesOn: false },
    checks: [
      { label: 'Aspect Ratio set to 9:16 Vertical (1080×1920)', test: (c) => c.aspectRatio === '9:16' },
      { label: 'Safe Zone Guides toggled ON (protects bottom 22% UI)', test: (c) => c.safeZoneGuidesOn },
      { label: 'Timeline Frame Rate >= 30 fps', test: (c) => c.timelineFps >= 30 },
    ],
  },
  {
    id: 'vid-ch-02',
    stage: 1,
    kind: 'challenge',
    number: 2,
    title: 'Challenge 02: Strip Frame-Zero Silence & Magnetic Black Gaps',
    brief: 'Viewers swipe away during a 1.5s awkward opening stare and two 3-frame black flashes between cuts.',
    goalSummary: 'Toggle `Trim Frame-0 Dead Silence`, `Remove Black Timeline Gaps (Ripple)`, and apply a `J-Cut Offset` for smooth flow.',
    hint: 'Enable all 3 timeline hygiene switches in the Timeline Controls panel.',
    xpReward: 25,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '9:16', safeZoneGuidesOn: true },
    checks: [
      { label: 'Frame 00:00 opening silence stripped tightly', test: (c) => c.deadSilenceTrimmed },
      { label: 'Magnetic Ripple removed all accidental black frame gaps', test: (c) => c.blackGapsRemoved },
      { label: 'Audio-first J-Cut transition offset applied', test: (c) => c.jCutApplied },
    ],
  },
  {
    id: 'vid-ch-03',
    stage: 1,
    kind: 'challenge',
    number: 3,
    title: 'Challenge 03: Set Up Clean 16:9 Long-Form YouTube Lecture',
    brief: 'Assemble a crisp widescreen software tutorial for YouTube watch pages at native 30fps.',
    goalSummary: 'Choose `16:9 Landscape`, `30 fps`, trim frame-zero silence, remove black gaps, and apply a `J-Cut`.',
    hint: 'Switch Aspect Ratio = `16:9`, FPS = `30`, then enable Trim Silence + Ripple Remove Gaps + J-Cut.',
    xpReward: 25,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '1:1', timelineFps: 24 },
    checks: [
      { label: 'Widescreen 16:9 Landscape canvas active', test: (c) => c.aspectRatio === '16:9' },
      { label: 'Crisp 30 fps standard tutorial frame rate', test: (c) => c.timelineFps === 30 },
      { label: 'Clean tight rough cut (No Frame-0 silence or black gaps)', test: (c) => c.deadSilenceTrimmed && c.blackGapsRemoved && c.jCutApplied },
    ],
  },
  {
    id: 'vid-ch-04',
    stage: 1,
    kind: 'challenge',
    number: 4,
    title: 'Challenge 04: Fix Choppy 24fps Slow-Motion B-Roll',
    brief: 'A `0.5x` coffee-pour B-roll clip stutters horribly because it was tagged as `24fps` without Optical Flow!',
    goalSummary: 'Use `60fps` source capture for `0.5x` slow motion on a `30fps` timeline (and enable Optical Flow smoothness).',
    hint: 'Set Source B-Roll FPS = `60fps`, Speed = `0.5x`, Timeline = `30fps`, and turn `Optical Flow ON`.',
    xpReward: 25,
    starter: { ...DEFAULT_VIDEO_BASE, slowMoClipFps: 24, slowMoSpeed: 0.5, opticalFlowOn: false },
    checks: [
      { label: 'Slow-motion B-roll captured at 60 fps source rate', test: (c) => c.slowMoClipFps === 60 },
      { label: '0.5x Slow-Motion speed active cleanly on 30fps timeline', test: (c) => c.slowMoSpeed === 0.5 && c.timelineFps === 30 },
      { label: 'Optical Flow smoothness check active', test: (c) => c.opticalFlowOn },
    ],
  },
  {
    id: 'vid-cap-01',
    stage: 1,
    kind: 'capstone',
    number: 5,
    title: 'CAPSTONE 1: High-Retention 9:16 Viral Hook Timeline',
    brief: 'Build the complete rough-cut skeleton for a 30s vertical Reel ready to pass TikTok/Shorts 3-second hold gates.',
    goalSummary: 'Combine `9:16`, `30fps`, `Safe Zones ON`, `No Frame-0 Silence`, `Zero Black Gaps`, `J-Cut`, and `Bold Safe Kinetic Captions`.',
    hint: 'Align all Stage 1 switches + select `Bold Safe Kinetic` subtitles.',
    xpReward: 50,
    starter: { ...DEFAULT_VIDEO_BASE },
    checks: [
      { label: '9:16 Vertical Canvas + Safe Zone Guides ON', test: (c) => c.aspectRatio === '9:16' && c.safeZoneGuidesOn },
      { label: 'Tight Rough Cut (Silence Trimmed, Zero Black Gaps, J-Cut)', test: (c) => c.deadSilenceTrimmed && c.blackGapsRemoved && c.jCutApplied },
      { label: 'Bold Safe Kinetic Captions selected (not tiny bottom edge)', test: (c) => c.captionStyle === 'bold_safe_kinetic' },
    ],
  },
  {
    id: 'vid-ch-05',
    stage: 2,
    kind: 'challenge',
    number: 6,
    title: 'Challenge 05: Normalize Vocals (-14 LUFS) & Duck Music Bed',
    brief: 'Phone viewers complain they can barely hear the presenter because loud beat music sits at `-4 dB`!',
    goalSummary: 'Enable `Loudness Normalization (-14 LUFS)`, pull Music Bed down between `-24 dB and -18 dB`, and verify `Ad-Safe Commercial Audio`.',
    hint: 'Toggle `Voice Normalized (-14 LUFS)`, drag Music Bed slider down to `-20 dB`, and check `Commercial-Safe Track`.',
    xpReward: 30,
    starter: { ...DEFAULT_VIDEO_BASE, voiceLoudnessNormalized: false, musicBedDb: -4, musicCommercialSafe: false },
    checks: [
      { label: 'Spoken vocals normalized cleanly to -14 LUFS', test: (c) => c.voiceLoudnessNormalized },
      { label: 'Music bed ducked cleanly under speech (-24 dB to -18 dB)', test: (c) => c.musicBedDb <= -18 && c.musicBedDb >= -24 },
      { label: 'Licensed Commercial / Royalty-Free music confirmed', test: (c) => c.musicCommercialSafe },
    ],
  },
  {
    id: 'vid-ch-06',
    stage: 2,
    kind: 'challenge',
    number: 7,
    title: 'Challenge 06: Rescue Invisible Captions Buried Under TikTok UI',
    brief: 'Currently subtitles sit at the tiny bottom edge (`tiny_bottom`) where TikTok captions cover half the letters!',
    goalSummary: 'Switch Caption Style to `Bold Safe Kinetic`, enable `Safe Zone Guides`, and layer `Tactile SFX` (`Whoosh/Pop`).',
    hint: 'Select `Bold Safe Kinetic`, toggle `Safe Zone Guides ON`, and enable `SFX Accents ON`.',
    xpReward: 30,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '9:16', captionStyle: 'tiny_bottom', safeZoneGuidesOn: false, sfxLayerOn: false },
    checks: [
      { label: 'Safe Zone Guides protecting Reels/TikTok/Shorts overlays', test: (c) => c.safeZoneGuidesOn },
      { label: 'High-contrast Bold Safe Kinetic Subtitles active', test: (c) => c.captionStyle === 'bold_safe_kinetic' },
      { label: 'Aligned Whoosh/Pop SFX track active', test: (c) => c.sfxLayerOn },
    ],
  },
  {
    id: 'vid-ch-07',
    stage: 2,
    kind: 'challenge',
    number: 8,
    title: 'Challenge 07: Protect Pure White Client Logos Under Color LUTs',
    brief: 'Client\'s pure white logo turned muddy orange because it sits BELOW the global Color Adjustment Layer!',
    goalSummary: 'Place the `Adjustment Color Layer BELOW Text & Logos`, and dial LUT Strength gently down between `25% and 45%`.',
    hint: 'Set `Adjustment Layer Order = Below Text/Logos` and slide `LUT Intensity` to `35%`.',
    xpReward: 30,
    starter: { ...DEFAULT_VIDEO_BASE, adjustmentLayerOrder: 'above_text', lutStrengthPct: 100 },
    checks: [
      { label: 'Color Adjustment Layer sits BELOW pure white logos & text', test: (c) => c.adjustmentLayerOrder === 'below_text' },
      { label: 'Creative LUT intensity blended gently (25%–45%, not 100%)', test: (c) => c.lutStrengthPct >= 25 && c.lutStrengthPct <= 45 },
    ],
  },
  {
    id: 'vid-ch-08',
    stage: 2,
    kind: 'challenge',
    number: 9,
    title: 'Challenge 08: Full Sound Design & Paid-Ad Audio Clearance',
    brief: 'A Google & YouTube Video Ad was muted for copyrighted music + harsh un-leveled vocal volume.',
    goalSummary: 'Activate `Commercial-Safe Instrumental`, `Voice -14 LUFS`, `Music -22 dB..-18 dB`, and `SFX Layer ON`.',
    hint: 'Check all audio clarity + commercial music switches cleanly.',
    xpReward: 30,
    starter: { ...DEFAULT_VIDEO_BASE, musicBedDb: -6, voiceLoudnessNormalized: false, sfxLayerOn: false, musicCommercialSafe: false },
    checks: [
      { label: 'Commercial-Safe Ad-Cleared Audio Track', test: (c) => c.musicCommercialSafe },
      { label: 'Normalized Voice (-14 LUFS) + Ducked Music (-24..-18 dB)', test: (c) => c.voiceLoudnessNormalized && c.musicBedDb <= -18 && c.musicBedDb >= -24 },
      { label: 'Subtle Whoosh/Pop SFX Layer Enabled', test: (c) => c.sfxLayerOn },
    ],
  },
  {
    id: 'vid-cap-02',
    stage: 2,
    kind: 'capstone',
    number: 10,
    title: 'CAPSTONE 2: Paid YouTube Action Video Ad Audio & Caption Mix',
    brief: 'Deliver a 16:9 commercial YouTube Ad cut passing strict audio clarity, ad-safe licensing, captions, and frame-zero pacing!',
    goalSummary: 'Configure `16:9`, `No Frame-0 Silence`, `Voice Normalized`, `Music -22..-18 dB`, `Commercial Safe`, `SFX ON`, and `Bold Safe Kinetic Captions`.',
    hint: 'Switch to `16:9`, configure the full audio clarity mix + Safe Kinetic Captions + zero opening silence.',
    xpReward: 50,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '9:16' },
    checks: [
      { label: '16:9 Widescreen Canvas + Zero Frame-0 Opening Silence', test: (c) => c.aspectRatio === '16:9' && c.deadSilenceTrimmed },
      { label: 'Commercial-Safe Music Ducked (-24 to -18 dB) + Normalized Voice', test: (c) => c.musicCommercialSafe && c.voiceLoudnessNormalized && c.musicBedDb <= -18 && c.musicBedDb >= -24 },
      { label: 'Audible + Silent Mobile Ready (Kinetic Captions + SFX)', test: (c) => c.captionStyle === 'bold_safe_kinetic' && c.sfxLayerOn },
    ],
  },
  {
    id: 'vid-ch-09',
    stage: 3,
    kind: 'challenge',
    number: 11,
    title: 'Challenge 09: Rescue Dark Over-Saturated Smartphone Color Grade',
    brief: 'Current clip looks dim (`Exposure -10`), flat, yet neon orange (`Saturation +30`, `LUT 100%`).',
    goalSummary: 'Fix Exposure (`+4 to +14`), Contrast (`+8 to +18`), natural Saturation (`+4 to +15`), LUT (`25%–45%`), and place Adjustment Layer `Below Text/Logos`.',
    hint: 'Set Exposure `+8`, Contrast `+14`, Saturation `+10`, LUT `35%`, and Adjustment Layer `Below Text`.',
    xpReward: 35,
    starter: { ...DEFAULT_VIDEO_BASE, exposureAdj: -10, contrastAdj: -5, saturationAdj: 30, lutStrengthPct: 100, adjustmentLayerOrder: 'above_text' },
    checks: [
      { label: 'Clean Balanced Exposure (+4 to +14)', test: (c) => c.exposureAdj >= 4 && c.exposureAdj <= 14 },
      { label: 'Healthy Crisp Contrast (+8 to +18)', test: (c) => c.contrastAdj >= 8 && c.contrastAdj <= 18 },
      { label: 'Natural Un-Plastic Skin Saturation (+4 to +15)', test: (c) => c.saturationAdj >= 4 && c.saturationAdj <= 15 },
      { label: 'LUT Blend 25%–45% + Adjustment Layer Below Brand Graphics', test: (c) => c.lutStrengthPct >= 25 && c.lutStrengthPct <= 45 && c.adjustmentLayerOrder === 'below_text' },
    ],
  },
  {
    id: 'vid-ch-10',
    stage: 3,
    kind: 'challenge',
    number: 12,
    title: 'Challenge 10: Eliminate Social Re-Compression Blur & WhatsApp Crush',
    brief: 'Client uploaded a blurry `720p Low-Bitrate HEVC` video forwarded over regular WhatsApp Video!',
    goalSummary: 'Export `1080p` (`or 4K`), `H.264` universal codec, `High` bitrate, and hand off via `Google Drive / Frame.io`.',
    hint: 'Resolution = `1080p`, Codec = `H.264 (.mp4)`, Bitrate = `High`, Delivery = `Google Drive / Frame.io`.',
    xpReward: 35,
    starter: { ...DEFAULT_VIDEO_BASE, exportResolution: '720p', exportCodec: 'hevc', exportBitrate: 'low', deliveryMethod: 'whatsapp_video' },
    checks: [
      { label: 'Resolution >= 1080p Full HD (no soft 720p)', test: (c) => c.exportResolution === '1080p' || c.exportResolution === '4k' },
      { label: 'Universal H.264 (.mp4) Codec + High Bitrate', test: (c) => c.exportCodec === 'h264' && c.exportBitrate === 'high' },
      { label: 'Delivered Lossless via Google Drive / Frame.io (not WhatsApp Video)', test: (c) => c.deliveryMethod === 'google_drive' },
    ],
  },
  {
    id: 'vid-cap-03',
    stage: 3,
    kind: 'capstone',
    number: 13,
    title: 'CAPSTONE 3: 60fps Slow-Mo Product Commercial + Natural Grade',
    brief: 'Finish a luxury gadget B-roll commercial: silky `0.5x` speed-ramped 60fps orbit + natural Rec.709 color + pure white overlay safety.',
    goalSummary: 'Set `60fps Slow-Mo Source` at `0.5x` + `Optical Flow ON`, fix Color sliders (`Exp +4..+14`, `Con +8..+18`, `Sat +4..+15`, `LUT 25..45%`), Adjustment `Below Text`, and `SFX ON`.',
    hint: 'Combine Stage 1 slow-mo perfection (`60fps -> 0.5x + Optical Flow`) with Stage 3 clean color calibration.',
    xpReward: 50,
    starter: { ...DEFAULT_VIDEO_BASE, slowMoClipFps: 24, slowMoSpeed: 1.0, exposureAdj: -8, saturationAdj: 28, lutStrengthPct: 90 },
    checks: [
      { label: '60fps Source Slow-Mo (0.5x) + Optical Flow Active', test: (c) => c.slowMoClipFps === 60 && c.slowMoSpeed === 0.5 && c.opticalFlowOn },
      { label: 'Balanced Rec.709 Grade (Exp +4..14, Con +8..18, Sat +4..15)', test: (c) => c.exposureAdj >= 4 && c.exposureAdj <= 14 && c.contrastAdj >= 8 && c.contrastAdj <= 18 && c.saturationAdj >= 4 && c.saturationAdj <= 15 },
      { label: '35% Subtle LUT + Adjustment Layer Below White Brand Text + SFX ON', test: (c) => c.lutStrengthPct >= 25 && c.lutStrengthPct <= 45 && c.adjustmentLayerOrder === 'below_text' && c.sfxLayerOn },
    ],
  },
  {
    id: 'vid-ch-11',
    stage: 4,
    kind: 'challenge',
    number: 14,
    title: 'Challenge 11: Multi-Platform Reels Export & Safe-Zone Audit',
    brief: 'Audit a final Instagram Reel + TikTok export prior to shipping to a client\'s Drive folder.',
    goalSummary: 'Verify `9:16`, `Safe Zones ON`, `Bold Kinetic Captions`, `Zero Black Gaps`, `1080p H.264 High Bitrate`, and `Google Drive Handoff`.',
    hint: 'Ensure all social vertical specs, clean timeline, and lossless 1080p H.264 Drive delivery are enabled.',
    xpReward: 35,
    starter: { ...DEFAULT_VIDEO_BASE, aspectRatio: '9:16', exportResolution: '4k', exportCodec: 'hevc', deliveryMethod: 'whatsapp_video' },
    checks: [
      { label: '9:16 Vertical + Safe Zones ON + Bold Kinetic Captions', test: (c) => c.aspectRatio === '9:16' && c.safeZoneGuidesOn && c.captionStyle === 'bold_safe_kinetic' },
      { label: 'Timeline Clean (Zero Frame-0 Silence / Zero Black Gaps)', test: (c) => c.deadSilenceTrimmed && c.blackGapsRemoved },
      { label: '1080p H.264 High Bitrate via Google Drive / Frame.io', test: (c) => c.exportResolution === '1080p' && c.exportCodec === 'h264' && c.exportBitrate === 'high' && c.deliveryMethod === 'google_drive' },
    ],
  },
  {
    id: 'vid-ch-12',
    stage: 4,
    kind: 'challenge',
    number: 15,
    title: 'Challenge 12: Complete 4-Pass Commercial Quality Control Sign-Off',
    brief: 'Final agency check: verify every audio, visual, safe-zone, and file-handoff rule passes simultaneously.',
    goalSummary: 'Lock Sound Mix (`-14 LUFS` + `-20dB` + `Commercial Safe` + `SFX`), Color Grade (`Natural + Below Text`), and `H.264 High Drive Delivery`.',
    hint: 'Ensure Audio Mix, Color Balance, and Export specs all hit agency green standards.',
    xpReward: 35,
    starter: { ...DEFAULT_VIDEO_BASE, exposureAdj: -10, lutStrengthPct: 100, musicBedDb: -4 },
    checks: [
      { label: 'Broadcast Audio Mix (-14 LUFS, -24..-18 dB Music, Commercial Safe, SFX)', test: (c) => c.voiceLoudnessNormalized && c.musicBedDb <= -18 && c.musicBedDb >= -24 && c.musicCommercialSafe && c.sfxLayerOn },
      { label: 'Natural Color + Below-Text Adjustment + LUT <= 45%', test: (c) => c.exposureAdj >= 4 && c.exposureAdj <= 14 && c.contrastAdj >= 8 && c.contrastAdj <= 18 && c.saturationAdj >= 4 && c.saturationAdj <= 15 && c.lutStrengthPct <= 45 && c.adjustmentLayerOrder === 'below_text' },
      { label: 'Clean 1080p/4K H.264 High Bitrate + Drive Delivery', test: (c) => (c.exportResolution === '1080p' || c.exportResolution === '4k') && c.exportCodec === 'h264' && c.exportBitrate === 'high' && c.deliveryMethod === 'google_drive' },
    ],
  },
  {
    id: 'vid-cap-04',
    stage: 4,
    kind: 'capstone',
    number: 16,
    title: 'CAPSTONE 4: Full-Stack Client Master Reel Production Sign-Off',
    brief: 'Your graduation project! Assemble a flawless agency-ready `9:16` commercial client Reel clearing ALL pacing, audio, caption, color, and delivery gates simultaneously.',
    goalSummary: 'Configure complete `9:16` production: Safe Zones, tight J-Cut pacing, Bold Kinetic Captions, full `-14 LUFS` commercial mix + SFX, Rec.709 color balance, and `1080p H.264 High Bitrate` via Google Drive.',
    hint: 'Review every panel carefully: Ratio `9:16` 30fps, all Timeline Hygiene switches ON, Bold Kinetic Captions, Audio Normalized + Music `-20dB` + Commercial Safe + SFX, Natural Exposure/Contrast/Sat + `35%` LUT Below Text, and `1080p H.264 High Drive`.',
    xpReward: 50,
    starter: { ...DEFAULT_VIDEO_BASE },
    checks: [
      { label: '9:16 Canvas + 30fps + Safe Zones + Full Rough Cut Hygiene (Silence, Gaps, J-Cut)', test: (c) => c.aspectRatio === '9:16' && c.timelineFps === 30 && c.safeZoneGuidesOn && c.deadSilenceTrimmed && c.blackGapsRemoved && c.jCutApplied },
      { label: 'Bold Safe Kinetic Captions + Normalized Voice + Ducked Safe Music + SFX', test: (c) => c.captionStyle === 'bold_safe_kinetic' && c.voiceLoudnessNormalized && c.musicBedDb <= -18 && c.musicBedDb >= -24 && c.musicCommercialSafe && c.sfxLayerOn },
      { label: 'Natural Rec.709 Color Grade + Subtle LUT (25–45%) Below Brand Graphics', test: (c) => c.exposureAdj >= 4 && c.exposureAdj <= 14 && c.contrastAdj >= 8 && c.contrastAdj <= 18 && c.saturationAdj >= 4 && c.saturationAdj <= 15 && c.lutStrengthPct >= 25 && c.lutStrengthPct <= 45 && c.adjustmentLayerOrder === 'below_text' },
      { label: '1080p H.264 High Bitrate Mastered & Handed Off Via Google Drive / Frame.io', test: (c) => c.exportResolution === '1080p' && c.exportCodec === 'h264' && c.exportBitrate === 'high' && c.deliveryMethod === 'google_drive' },
    ],
  },
];

export interface SimulatedVideoMetrics {
  retentionScorePct: number;
  audioClarityDbGap: number;
  visualNaturalScore: number;
  exportSharpnessGrade: string;
}

export function simulateVideoMetrics(cfg: VideoEditConfig): SimulatedVideoMetrics {
  let retention = 38;
  if (cfg.deadSilenceTrimmed) retention += 14;
  if (cfg.blackGapsRemoved) retention += 8;
  if (cfg.jCutApplied) retention += 7;
  if (cfg.safeZoneGuidesOn) retention += 6;
  if (cfg.captionStyle === 'bold_safe_kinetic') retention += 14;
  if (cfg.sfxLayerOn) retention += 6;
  if (cfg.aspectRatio === '9:16' || cfg.aspectRatio === '16:9') retention += 4;
  retention = Math.min(96, retention);

  const voiceRef = cfg.voiceLoudnessNormalized ? -4 : -10;
  const audioClarityDbGap = Math.max(0, voiceRef - cfg.musicBedDb);

  let colorScore = 50;
  if (cfg.exposureAdj >= 4 && cfg.exposureAdj <= 14) colorScore += 15;
  if (cfg.contrastAdj >= 8 && cfg.contrastAdj <= 18) colorScore += 12;
  if (cfg.saturationAdj >= 4 && cfg.saturationAdj <= 15) colorScore += 12;
  if (cfg.lutStrengthPct >= 25 && cfg.lutStrengthPct <= 45) colorScore += 6;
  if (cfg.adjustmentLayerOrder === 'below_text') colorScore += 5;
  colorScore = Math.min(100, colorScore);

  const exportSharpnessGrade =
    cfg.exportCodec === 'h264' &&
    cfg.exportBitrate === 'high' &&
    cfg.deliveryMethod === 'google_drive' &&
    cfg.exportResolution !== '720p'
      ? 'A+ (Broadcast Sharp)'
      : cfg.deliveryMethod === 'whatsapp_video' || cfg.exportBitrate === 'low'
      ? 'C- (Compressed Blur Risk)'
      : 'B (Acceptable)';

  return {
    retentionScorePct: retention,
    audioClarityDbGap,
    visualNaturalScore: colorScore,
    exportSharpnessGrade,
  };
}
