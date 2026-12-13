import type { CourseModuleSection, SlideVisualSpec } from '../../types/academy';

interface CapcutSlideInput {
  code: string;
  title: string;
  body: string[];
  bullets: string[];
  notes: string;
  visual: SlideVisualSpec;
}

function makeCapcutSlide(input: CapcutSlideInput): CourseModuleSection {
  return {
    code: input.code,
    title: input.title,
    body: input.body,
    bullets: input.bullets,
    notes: input.notes,
    visual: input.visual,
  };
}

// Modules 4 & 5 — 22 illustrated slides each = 44 slides (Total Course 09 = 110 illustrated slides!)
export const CAPCUT_SLIDES_PART_B: Record<string, CourseModuleSection[]> = {
  'course09-mod-4': [
    makeCapcutSlide({
      code: '4.1',
      title: 'Attention Economics: Winning the 0–3 Second Thumb-Stop Gate',
      body: [
        'On TikTok, Instagram Reels, and YouTube Shorts, algorithms don\'t reward polite slow warm-ups—they test every upload on ~200 viewers and measure **3-Second Hold Rate (`>= 65%–75%`)** and **Average Watch Percentage**.',
        'If your opening 1.5 seconds start with someone adjusting their collar, saying *"Uhm hi guys..."*, or fading in from black, 70% of viewers swipe away instantly!',
      ],
      bullets: [
        'Start Mid-Motion / Mid-Breath: Cut dead silence BEFORE the very first word (`0.00s` instant voice!).',
        'Visual Contrast Hook: Bold top-safe title + unexpected camera motion or tactile close-up.',
        'Curiosity Loop: Open a concrete question or conflict in second 1 that viewers stay until second 25 to resolve.',
      ],
      notes: 'Open your timeline at `00:00:00.00`, zoom way in on Track A1, and chop any 0.3-second blank silence gap sitting before the speaker\'s first syllable! Instant energy doubles 3-second hold rate.',
      visual: {
        kind: 'capcut-captions',
        ribbonTab: '0–3s Hook',
        captionPreview: {
          line: 'DELETE SILENCE AT',
          highlightWord: 'FRAME 00:00',
          styleTag: 'High-Retention Vertical Hook Architecture',
          ratio: '9:16',
        },
        dialogFields: [
          { label: '0:00–0:03 Hold Target', value: '>= 70% Stay Watching', checked: true },
          { label: 'First Frame Content', value: 'Instant Speech + Motion', checked: true },
          { label: 'Visual Pattern Rule', value: 'Fresh Visual Every 2.5s', checked: true },
        ],
        caption: 'Figure 4.1: Eliminating frame-zero hesitation to pass short-form algorithm gates.',
      },
    }),
    makeCapcutSlide({
      code: '4.2',
      title: 'The 3-Layer Hook: Visual Hook + Text Hook + Spoken Audio Hook',
      body: [
        'Top short-form editors stack **all three hook channels simultaneously inside the first 3 seconds**: what eyes see (**Visual Hook**), what silent scrollers read (**On-Screen Text Hook**), and what headphone users hear (**Spoken Hook**).',
        'When all three reinforce one bold promise ("3 Excel formulas saving 2 hours every Friday"), swipe-away probability plummets.',
      ],
      bullets: [
        'Visual Hook: Crisp 120% punch-in zoom, unusual angle, pouring/typing action, or floating proof card.',
        'Text Hook: Short 5–7 word contrasting headline pinned cleanly above speaker\'s brow inside top safe zone.',
        'Audio Hook: Direct crisp statement + subtle *Soft Whoosh/Pop* SFX on word #1.',
      ],
      notes: 'Keep the Text Hook and Spoken Hook complementary—not awkwardly fighting! If the visual headline asks *"Making this CapCut mistake?"*, let voice answer *"90% of beginners put subtitles right under the TikTok caption bar..."*',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: '3-Layer Hook',
        dialogTitle: 'Synchronized 3-Channel 0–3s Opening Stack',
        outputBadge: '75%+ Hold Target',
        ribbonButtons: ['T2 Visual Text Hook', 'V1 Motion Punch-In', 'A1 Instant Vocal + Pop'],
        timelineTracks: [
          { track: 'T2 HOOK', label: '5-Word Title', tone: 'amber', segments: [{ text: '"STOP THIS CAPCUT MISTAKE"', widthPct: 38 }] },
          { track: 'V1 FRAME', label: 'Motion Punch', tone: 'emerald', segments: [{ text: '122% -> 100% Fast Zoom Out (0.4s)', widthPct: 38 }, { text: 'Body Explanation', widthPct: 62 }] },
          { track: 'A1 VOICE', label: 'Zero Gap', tone: 'blue', segments: [{ text: 'First Syllable at 0.00s + SFX Pop', widthPct: 100 }] },
        ],
        caption: 'Figure 4.2: Aligning Text, Motion, and Voice right at 00:00.00.',
      },
    }),
    makeCapcutSlide({
      code: '4.3',
      title: 'Retention Pacing Curves: Micro-Resets Every 2 to 4 Seconds',
      body: [
        'Modern mobile attention spans drift naturally around second 4 if nothing visually evolves. Pro retention editors embed gentle **Visual Resets** every `2–4 seconds` without making viewers dizzy.',
        'Rotate smoothly across five low-effort resets: `100% -> 122% Punch-In`, `2.5s B-Roll Cutaway`, `UI Screenshot Highlight`, `Kinetic Keyword Card`, and `Angle/Sound Beat Shift`.',
      ],
      bullets: [
        'Vary Reset Types: Avoid punching in `100% -> 120%` robotically 15 times in a row—alternate Zoom -> B-Roll -> Graphic Card!',
        'Match Energy to Topic: Fast product ads reset every 1.5–2.5s; deeper coaching stories reset gently every 3–5s.',
        'Check Analytics: Study YouTube Studio / TikTok retention graphs to spot exact seconds where viewers drop!',
      ],
      notes: 'Wait until you review real YouTube Retention Charts: every steep vertical dip corresponds directly to a boring 6-second static shot or slow tangent in your timeline!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Retention Beats',
        dialogTitle: 'Rotating 5 Visual Reset Patterns Every 2.5–3.5 Seconds',
        outputBadge: 'Zero Static Drift',
        ribbonButtons: ['0s: 3-Layer Hook', '3s: B-Roll Cut', '6s: 122% Punch-In', '9s: Proof Card', '12s: Screen Demo'],
        timelineTracks: [
          { track: 'VISUALS', label: 'Varied Rhythm', tone: 'emerald', segments: [{ text: 'Hook', widthPct: 18 }, { text: 'B-Roll', widthPct: 22 }, { text: '122% Close', widthPct: 20 }, { text: 'KPI Card', widthPct: 20 }, { text: 'Demo', widthPct: 20 }] },
        ],
        caption: 'Figure 4.3: Alternating reset techniques prevents visual monotony.',
      },
    }),
    makeCapcutSlide({
      code: '4.4',
      title: 'Seamless Infinite Loop Edits for TikTok & Reels Replay Boost',
      body: [
        'Short-form platforms weigh **Loops / Rewatches (`> 100% average watch duration`)** heavily when deciding which reels push past 100k views!',
        'Write scripts so the **last sentence flows directly into the very first word**: *"...which is exactly why you must never overlook -> [LOOP] -> ...this first CapCut audio setting."* Cut tightly on `A1` with zero pause at end!',
      ],
      bullets: [
        'Zero "Bye Guys / Thanks For Watching" Outro: Saying goodbye triggers viewers to swipe away BEFORE video finishes!',
        'Music Seam Trick: Match music loop tempo gently or cut straight at bar downbeat.',
        'Text Clue: End visual frame cleanly so transition back to `0:00` feels natural.',
      ],
      notes: 'Deleting *"Okay guys, like and follow for part 2, bye!"* from the end of Reels immediately recovers 15%–25% of completion rate because viewers stay through the very last frame!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Loop Ending',
        dialogTitle: 'Seamless Spoken Loop Transition (End -> Frame 00:00)',
        outputBadge: '> 100% Avg Watch Time',
        ribbonButtons: ['No Goodbye Outro', 'Cut Final Breath Tight', 'Sentence Loops Back to Hook'],
        timelineTracks: [
          { track: 'A1 LOOP', label: 'Seamless Audio', tone: 'emerald', segments: [{ text: '...this #1 setting (0:00)', widthPct: 35 }, { text: 'Middle Demo Proof', widthPct: 35 }, { text: '...which starts right with -> (0:28)', widthPct: 30 }] },
        ],
        caption: 'Figure 4.4: Writing & trimming continuous loops to earn organic replay spikes.',
      },
    }),
    makeCapcutSlide({
      code: '4.5',
      title: 'Editing High-Converting Paid Video Ads (Meta, TikTok & YouTube)',
      body: [
        'Organic Reels chase entertainment & loops; **Paid Video Ads (Course 08!)** chase **Qualified Clicks & Purchases (`ROAS`)**. In paid ads, beauty never beats **Direct-Response Clarity**!',
        'Every high-ROAS paid ad edit needs four non-negotiable pieces cleanly visible: **Pain Callout Hook (0–3s)** -> **Tactile Demo/Proof (3–20s)** -> **Overcoming Doubt/Social Proof (20–35s)** -> **Clear Offer + CTA Banner (Final 8s)**.',
      ],
      bullets: [
        'Native UGC Aesthetic: Ads edited like helpful creator tutorials bypass "banner blindness" better than glossy TV logos.',
        'Product In Frame By Second 2: Never keep prospects guessing what you sell until second 25.',
        'Persistent Micro-Banner (Optional): Subtle corner trust badge (`4.9★ · 5,000+ Learners`) adds quiet authority.',
      ],
      notes: 'Here is how Course 08 + Course 09 work seamlessly in real agencies: editors deliver **1 Core Ad Body (`0:05–0:40`) + 3 Swapped Opening Hooks (`Hook A, B, C`)** in one batch so the media buyer tests them immediately in Google/Meta Ads!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Paid Ad Cut',
        dialogTitle: 'Modular 3-Hook Ad Delivery Batch for Paid Media Buyers',
        outputBadge: 'ROAS Creative Stack',
        ribbonButtons: ['Hook A (Pain)', 'Hook B (Myth)', 'Hook C (Result)', 'Shared Demo Body + CTA'],
        timelineTracks: [
          { track: '0–5s', label: 'Swap Hooks', tone: 'amber', segments: [{ text: 'Export 1: Hook A', widthPct: 33 }, { text: 'Export 2: Hook B', widthPct: 33 }, { text: 'Export 3: Hook C', widthPct: 34 }] },
          { track: '5–45s', label: 'Proven Core', tone: 'emerald', segments: [{ text: 'Shared Visual Proof Demo + Testimonial + Clear CTA End Card', widthPct: 100 }] },
        ],
        caption: 'Figure 4.5: Producing multi-hook creative variations cleanly from one timeline.',
      },
    }),
    makeCapcutSlide({
      code: '4.6',
      title: 'Before/After Transformations & Client Testimonial Compilations',
      body: [
        'Social proof sells skeptical buyers faster than brand promises. When editing client testimonials or transformation reels (`Website Redesign`, `Fitness`, `Skill Career Growth`), pair **Real Voice Clips** with visual **Result Screenshots / Work Samples**!',
        'Cut long rambling 3-minute Zoom testimonials ruthlessly down into crisp **20–40 second highlight quotes** stitching 3 enthusiastic students back-to-back.',
      ],
      bullets: [
        'Highlight Key Words: Pop bright text quotes (`"Landed my first remote client in 6 weeks"`) as students say them!',
        'Keep Audio Level Uniform (`-14 LUFS`) across all Zoom/WhatsApp voice clips recorded on different phones!',
        'Blur sensitive client last names/emails if requested cleanly.',
      ],
      notes: 'Zoom & WhatsApp video testimonials often vary wildly in volume and lighting—always apply **Loudness Normalization (-14 LUFS)** and quick **White Balance/Exposure shot matching** so compilation reels feel cohesive.',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Testimonials',
        dialogTitle: 'Rapid 3-Student Proof Montage Stack',
        outputBadge: 'Normalized Across Clips',
        ribbonButtons: ['Student 1 (10s)', 'Student 2 (10s)', 'Student 3 (10s)', 'Normalize -14 LUFS'],
        timelineTracks: [
          { track: 'T1 QUOTES', label: 'Result Badges', tone: 'amber', segments: [{ text: '"Best Excel Course"', widthPct: 33 }, { text: '"Hired in 4 Wks"', widthPct: 34 }, { text: '"4.2x Ad ROAS"', widthPct: 33 }] },
          { track: 'V1 CLIPS', label: 'Matched Clips', tone: 'emerald', segments: [{ text: 'Clip 1 (-14 LUFS)', widthPct: 33 }, { text: 'Clip 2 (-14 LUFS)', widthPct: 34 }, { text: 'Clip 3 (-14 LUFS)', widthPct: 33 }] },
        ],
        caption: 'Figure 4.6: Tightening multi-clip testimonials into high-trust proof reels.',
      },
    }),
    makeCapcutSlide({
      code: '4.7',
      title: 'Long-Form YouTube Storytelling Structure (10–20 Minute Edits)',
      body: [
        'Unlike 30-second Shorts, long-form YouTube tutorials and vlogs require **breathing room** so viewers don\'t get exhausted. Balance high-energy openings (`0:00–0:45` Hook + Roadmap Preview) with calmer rhythmic **Chapter Breaks**.',
        'Insert crisp 1.5s **Chapter Title Cards** (`"Part 2: Writing XLOOKUP"`) paired with soft *Whoosh* transitions so long viewers orient smoothly.',
      ],
      bullets: [
        'First 30s ("The Payoff Promise"): Confirm they clicked the right video & preview final outcome immediately!',
        'Visual Breathers: Slow pacing slightly during dense tutorials so students actually follow mouse clicks!',
        'Subtle End Screen Holding (`Final 15s`): Leave clean dedicated space at video tail for YouTube\'s "Watch Next" clickable video boxes!',
      ],
      notes: 'Designing a dedicated **"Watch Next" End-Screen Layout** for the final 15 seconds (`16:9` box placeholders while speaking calmly about Part 2!) dramatically boosts YouTube Session Watch Time!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Long-Form YT',
        dialogTitle: '12-Minute YouTube Video Act Structure & End-Screen Framing',
        outputBadge: 'Balanced Pacing',
        timelineTracks: [
          { track: 'V1 ACTS', label: 'Video Flow', tone: 'emerald', segments: [{ text: '0:00 Hook', widthPct: 14 }, { text: 'Ch 1 Setup', widthPct: 26 }, { text: 'Ch 2 Deep Demo', widthPct: 40 }, { text: '15s End-Screen', widthPct: 20 }] },
          { track: 'T1 CHAPTERS', label: 'Title Cards', tone: 'blue', segments: [{ text: 'Outcome', widthPct: 14 }, { text: '[Ch 01]', widthPct: 26 }, { text: '[Ch 02]', widthPct: 40 }, { text: '[Next Video Boxes]', widthPct: 20 }] },
        ],
        caption: 'Figure 4.7: Pacing long-form YouTube videos with chapter resets and clickable end screens.',
      },
    }),
    makeCapcutSlide({
      code: '4.8',
      title: 'Screen-Recording Tutorials Like Ali Abdaal & Pro Tech Channels',
      body: [
        'Static 1080p full-screen mouse recordings look microscopic on smartphone screens! Top tech YouTubers make software tutorials magnetic by **Zooming Smoothly into Active Buttons (`160%–220%` via Ease-Out Keyframes)** as they click them, then zooming back out to `100%`!',
        'Add subtle **Cursor Click Rings**, soft **Dark Backdrop Rounded Frame (`Scale 92%` sitting over textured dark slate gradient)**, and clean **Keyboard Shortcut Badges** (`Ctrl + B`) at the bottom edge.',
      ],
      bullets: [
        'Zoom-To-Button: Keyframe Scale `100% -> 180%` over 0.35s smoothly targeting the exact menu item clicked!',
        '4K Display Recording: Record screens crisp at 1080p/1440p/4K with larger UI zoom (`125%`) before importing!',
        'Speed Through Dead Typing: Speed up 8-second silent typing or loading bars to `3.0x` cleanly with subtle mechanical tick SFX.',
      ],
      notes: 'Remember: 70% of students watch software tutorials on smartphones—zooming smoothly into formulas/buttons (`165%+`) ensures every word on screen remains effortlessly legible!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Tech Tutorial',
        dialogTitle: 'Dynamic Screen-Capture Framing & Keyframe Button Zooms',
        outputBadge: 'Mobile Legible',
        ribbonButtons: ['92% Rounded Window', 'Zoom 180% to Button', 'Speed 3x Loading Wait', 'Shortcut Pill Overlay'],
        timelineTracks: [
          { track: 'V2 BADGES', label: 'Key Shortcuts', tone: 'amber', segments: [{ text: '[Ctrl+B]', widthPct: 25 }, { text: '[Auto Captions]', widthPct: 35 }] },
          { track: 'V1 SCREEN', label: 'Zoom Keyframes', tone: 'emerald', segments: [{ text: '100% Overview', widthPct: 30 }, { text: '◆ Zoom 180% Click ◆', widthPct: 40 }, { text: 'Zoom 100%', widthPct: 30 }] },
        ],
        caption: 'Figure 4.8: Framing UI tutorials with dynamic zoom keyframes and shortcut callouts.',
      },
    }),
    makeCapcutSlide({
      code: '4.9',
      title: 'Documentary / Faceless Storytelling Edits (Maps, Paper & Highlighters)',
      body: [
        'Faceless documentary channels earn millions of views pairing compelling narration with **Archival Headlines**, **Animated Paper Textures**, **Red/Yellow Highlighter Sweeps**, and **Animated Map Arrows**!',
        'Inside CapCut, layer a subtle **Aged Paper / Chalkboard Backdrop (`V1`)**, place crisp dark **Newspaper Screenshot (`V2` with Drop Shadow + slight `2°` Tilt)**, sweep a yellow highlight bar (`V3` Mask wipe!), and softly keyframe slow camera drift (`100% -> 108%`)!',
      ],
      bullets: [
        'Newspaper Tear Reveal: Drop PNG paper cut + crisp *Paper Rip SFX* (`-14 dB`)!',
        '3-Layer Depth: Backdrop (`Blurred`) + Document Card (`Sharp + Drop Shadow`) + Floating Dust (`Screen 20%`).',
        'Voice Anchor: Crisp dramatic voiceover pacing paired with atmospheric ambient pad.',
      ],
      notes: 'Building a small library of 5 transparent PNG elements (`Paper_Sheet`, `Red_Arrow`, `Yellow_Highlight_Stroke`, `Film_Dust`) unlocks full documentary editing straight inside CapCut Desktop!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Docu Style',
        dialogTitle: 'Layered Paper-Card Documentary Motion Stack',
        outputBadge: '3D Depth Layers',
        timelineTracks: [
          { track: 'V4 FX', label: 'Dust + Light', tone: 'slate', segments: [{ text: 'Subtle Film Dust (Blend: Screen 20%)', widthPct: 100 }] },
          { track: 'V3 MARKER', label: 'Highlight', tone: 'amber', segments: [{ text: 'Yellow Highlighter Wipe Over Headline', widthPct: 60 }] },
          { track: 'V2 CARD', label: 'Article / Photo', tone: 'blue', segments: [{ text: 'Tilted 2° Screenshot + Shadow (Slow Zoom)', widthPct: 100 }] },
          { track: 'V1 BG', label: 'Paper Base', tone: 'emerald', segments: [{ text: 'Dark Slate / Parchment Paper Texture', widthPct: 100 }] },
        ],
        caption: 'Figure 4.9: Achieving high-retention documentary polish strictly inside CapCut.',
      },
    }),
    makeCapcutSlide({
      code: '4.10',
      title: 'Real Estate & Event Aftermovie Editing Secrets',
      body: [
        'Shooting & editing luxury homes, weddings, conferences, or academy graduations relies on **Speed Ramped Walk-Throughs**, **Beat-Matched Crowd Energy**, and **Clean Location Title Cards**.',
        'Speed up hallway transitions (`3.5x`) and slow right back down (`0.5x` on `60fps` clips!) as doors swing open into bright living rooms or applause bursts.',
      ],
      bullets: [
        'Real Estate Rule: Keep verticals straight (`Avoid heavy tilted Dutch angles!`) and warm up dim tungsten corners cleanly.',
        'Event Sound Design: Blend subtle crowd applause/laughter (`-18 dB`) briefly beneath music beats so events feel alive and electric!',
        'Feature Badges: Add sleek lowercase price/location cards (`"4-Bed Duplex · Lekki Phase 1"`).',
      ],
      notes: 'Blending 2 seconds of natural microphone room laughter or applause during an event aftermovie brings genuine human emotion into the music edit!',
      visual: {
        kind: 'capcut-color',
        ribbonTab: 'Events & Homes',
        dialogTitle: 'Real Estate & Event Aftermovie Balance Checklist',
        outputBadge: 'Warm & Energetic',
        colorControls: [
          { name: 'Hallway Speed-Ramp Burst', value: '3.5x -> 0.5x Hero Reveal', pct: 85 },
          { name: 'Beat-Sync Crowd Cuts', value: 'Matched to Drum Markers', pct: 90 },
          { name: 'Natural Crowd Audio Peek', value: '-18 dB Emotional Lift', pct: 48 },
          { name: 'Straight Architectural Lines', value: 'Zero Crooked Horizons', pct: 96 },
        ],
        caption: 'Figure 4.10: Blending speed ramps, clean horizons, and live ambience in event edits.',
      },
    }),
    makeCapcutSlide({
      code: '4.11',
      title: 'Designing Click-Worthy Video Thumbnails & Cover Frames',
      body: [
        'The sharpest edit in the world still flops if zero viewers tap Play! For **YouTube 16:9** (`1280×720`) and **Instagram/TikTok 9:16 Covers**, design covers with **3 Clear Visual Pillars**: **1 Expressive Focal Subject**, **Max 3–4 Giant Words** (never repeat the full video title!), and **High Color Contrast**.',
        'CapCut lets you grab clean high-res still frames directly OR customize a sleek cover template before export.',
      ],
      bullets: [
        'Mobile Tiny-Check: Zoom thumbnail preview down to 10% size on laptop—can you STILL read the main words in 1 second?',
        'Avoid Bottom-Right Corner Text on YouTube Thumbnails (covered by YouTube\'s `"4:12"` duration timestamp pill!).',
        'Cohesion Rule: Keep thumbnail promise 100% honest and mirrored directly inside opening 5 seconds!',
      ],
      notes: 'Never slap tiny 14-word paragraphs onto thumbnails! Use **2 to 4 big punchy words** that create an irresistible curiosity gap alongside your full clickable YouTube title.',
      visual: {
        kind: 'capcut-captions',
        ribbonTab: 'Thumbnails',
        captionPreview: {
          line: '3 WORDS MAX:',
          highlightWord: 'STOP SCROLLING',
          styleTag: 'Thumbnail & Reel Cover Visual Rules (Avoid Timestamp Zone)',
          ratio: '16:9',
        },
        dialogFields: [
          { label: 'Word Count Ceiling', value: '2 – 4 Giant Words', checked: true },
          { label: 'Bottom-Right Timestamp', value: 'Leave Clear of Text!', checked: true },
          { label: 'Tiny Mobile Readability', value: 'Passed 10% Zoom Test', checked: true },
        ],
        caption: 'Figure 4.11: High-contrast cover framing avoiding YouTube timestamp overlays.',
      },
    }),
    makeCapcutSlide({
      code: '4.12',
      title: 'Practicing Complete Ad & Reel Timelines in CapCut Studio',
      body: [
        'Switch into Stage 4 of the **CapCut Video Studio** tab to assemble complete commercial deliverables combining **Aspect Ratio**, **Safe Zones**, **J-Cuts**, **Color Grading**, **Audio Mixing**, and **Export Encoding**!',
        'Pass automated validation checks across Challenges 11–12 and Capstone 4 to verify agency delivery mastery.',
      ],
      bullets: [
        'Configure clean `1080p` / `30fps` or `60fps` + `H.264` universal social compatibility.',
        'Maintain proper Audio Ducking + Safe Zone Captions + Natural Color.',
        'Earn final Stage 4 Studio XP badges!',
      ],
      notes: 'Every check rule inside the studio reflects real quality gates top creative agencies enforce before handing MP4 files to clients.',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Lab Stage 4',
        dialogTitle: 'CapCut Studio · Full Commercial Production Verification',
        outputBadge: 'Automated Studio QA',
        ribbonButtons: ['9:16 Safe Zones', 'Voice/Music Balance', 'Rec.709 Grade', '1080p H.264 Export'],
        caption: 'Figure 4.12: Validating end-to-end commercial quality inside Stage 4 Studio.',
      },
    }),
    makeCapcutSlide({
      code: '4.13',
      title: 'Export Mastery: Resolution, Bitrate, Frame Rate & Codec (H.264 vs HEVC)',
      body: [
        'Wrong export settings turn crisp 4K edits into blurry blocky pixel soup online! Understand the four crucial switches inside CapCut\'s **Export Modal**: **Resolution (`1080p` vs `4K`)**, **Bitrate**, **Codec (`H.264` vs `HEVC / H.265`)**, and **Frame Rate (`30fps` / `60fps`)**.',
        'For **Universal Client & Paid Ad Compatibility** (`Google Ads`, `WhatsApp`, `Instagram`, `Older Windows`), always export **`.mp4` using `H.264`** (`High Bitrate` or `Recommended`, `~12–20 Mbps` at 1080p)!',
      ],
      bullets: [
        'Codec Choice: `H.264` plays smoothly on 99.9% of phones, ad managers & browsers; `H.265 (HEVC)` shrinks file sizes neatly for 4K YouTube if client devices support it.',
        'Match Timeline FPS: Never export a 24fps film at 60fps randomly (duplicates frames unevenly!).',
        'Bitrate Caution: Tiny `Low` bitrate smears detailed foliage and fast confetti into blurry blocks!',
      ],
      notes: 'Remember WhatsApp / Email file-size trap: NEVER send finished client reels through regular uncompressed WhatsApp Video (WhatsApp crushes bitrate heavily!). Send via **WhatsApp Document**, **Google Drive**, or **Frame.io** so pixels stay razor-sharp!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Export Specs',
        dialogTitle: 'Recommended Production Export Presets (.mp4 H.264)',
        outputBadge: 'Platform Optimal',
        exportSpecs: [
          { label: 'Reels / TikTok / Shorts', value: '1080p · H.264 · High', badge: 'Avoids re-encode blur' },
          { label: 'YouTube Ads / 16:9 Master', value: '1080p or 4K · H.264', badge: '15–35 Mbps crisp' },
          { label: 'Client Handoff Channel', value: 'Google Drive / Frame.io', badge: 'Zero WhatsApp crush!' },
          { label: 'Frame Rate Rule', value: 'Match Timeline FPS', badge: 'No choppy frame dupes' },
        ],
        caption: 'Figure 4.13: Clean export encoding settings preventing compression mud.',
      },
    }),
    makeCapcutSlide({
      code: '4.14',
      title: 'Why Uploaded Videos Look Blurry on Social Media (And How to Stop It)',
      body: [
        'Uploaded an ultra-sharp 4K 150Mbps video straight to Instagram/TikTok only to watch their servers re-compress it into a soft smeared mess?',
        'Social platforms aggressively squeeze giant high-bitrate 4K clips—AND have a hidden user setting: turn ON **"Upload at Highest Quality"** inside TikTok/Instagram upload screens, export crisp **1080p (`High/Recommended` ~12–18 Mbps)**, and check **"High Quality Uploads"**!',
      ],
      bullets: [
        'Export 1080p (`1080×1920`) specifically for TikTok/IG Reels rather than bloated 4K 200Mbps files!',
        'Toggle **"Allow High-Quality Uploads"** inside Instagram Settings -> Data Usage AND TikTok Upload -> More Options!',
        'Maintain subtle Sharpen (`+10`) without crazy noisy grain that eats compression bandwidth.',
      ],
      notes: 'Advise every client during delivery: *"Please download from Google Drive to your Phone Camera Roll—never forward via normal WhatsApp video—and check High-Quality Upload before posting!"*',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Platform Sharpness',
        dialogTitle: 'Preventing Social Platform Re-Compression Blur',
        outputBadge: 'Razor-Sharp Uploads',
        exportSpecs: [
          { label: 'Optimal Social Export', value: '1080 × 1920 @ 30fps', badge: 'Sweet spot resolution' },
          { label: 'Bitrate Balance', value: 'Recommended / High (~15 Mbps)', badge: 'Fast clean transcode' },
          { label: 'Transfer Method', value: 'Drive / AirDrop / Document', badge: 'Preserve 100% quality' },
          { label: 'IG / TikTok Switch', value: 'Upload Highest Quality ON', badge: 'Essential app setting' },
        ],
        caption: 'Figure 4.14: Keeping exported pixels sharp after social network processing.',
      },
    }),
    makeCapcutSlide({
      code: '4.15',
      title: 'Client Delivery, Revision Rounds & Frame.io Review Workflows',
      body: [
        'Sending a video with *"Let me know what you think!"* invites 18 vague confusing WhatsApp text replies (`"Change that music clip at the part where you zoomed in slightly"`).',
        "Upload drafts to **Frame.io (Free tier)** or **CapCut Space Review Link**, where clients click exact frames leaving **timestamped pin notes (`00:14: \"Swap word 'Best' to 'Fastest'\"`)**, and include **2 clean included revision rounds** clearly in contracts!",
      ],
      bullets: [
        'File Versioning Discipline: Never name files `Final_FINAL_v2_REAL.mp4`! Always use `Client_Project_v01.mp4`, `v02.mp4`, `MASTER.mp4`.',
        'Burn Subtle Timecode or Clean Watermark? Keep drafts clean on trusted retainers, or use private review links.',
        'Archive Master Projects + Cleaned Exports cleanly for 60–90 days for fast future ad hook swaps!',
      ],
      notes: 'Timestamped feedback (`00:12`, `00:29`) cuts revision editing time from 90 confusing minutes down to 10 peaceful minutes!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Client Review',
        dialogTitle: 'Structured Timestamp Revision & Versioning Pipeline',
        outputBadge: 'Max 2 Revision Rounds',
        ribbonButtons: ['v01 Rough Draft', 'Frame.io Timestamp Notes', 'v02 Polish', 'FINAL_MASTER.mp4'],
        caption: 'Figure 4.15: Streamlining client reviews via timestamped feedback links.',
      },
    }),
    makeCapcutSlide({
      code: '4.16',
      title: 'Batch Production: How Pro Editors Cut 10 Reels in 2 Hours',
      body: [
        'Never edit one short video completely from start to finish before starting #2! Batching multiplies speed 3× using assembly-line momentum.',
        'Batch all 10 **Rough Cuts** first (35m) -> Batch **Audio Cleanup & Captions** across all 10 (30m) -> Batch **B-Roll & SFX** (35m) -> Queue **All 10 Exports** during lunch!',
      ],
      bullets: [
        'Standardize Reusable Brand Templates (`Font + Color Adjustment + End Card`) per retainer client.',
        'Pre-Download 50 Curated B-Roll & 15 Favorite SFX inside one shared Studio Assets Library.',
        'Multitask Renders: Export finished batch while wrapping email updates.',
      ],
      notes: 'Notice how assembly-line batching keeps your brain locked in ONE creative gear at a time (cutting -> audio -> captions -> color) instead of context-switching constantly!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Batch Flow',
        dialogTitle: 'Assembly-Line Batching: 10 Client Reels in One Session',
        outputBadge: '3x Hourly Output',
        timelineTracks: [
          { track: 'STEP 1', label: 'All 10 Rough', tone: 'emerald', segments: [{ text: 'Trim Dead Air Across All 10 Clips First', widthPct: 100 }] },
          { track: 'STEP 2', label: 'All Audio/Subs', tone: 'amber', segments: [{ text: 'Normalize -14 LUFS + Generate & Proof Captions', widthPct: 100 }] },
          { track: 'STEP 3', label: 'B-Roll + Grade', tone: 'blue', segments: [{ text: 'Paste Adjustment Layer + Drop B-Roll + Queue Exports', widthPct: 100 }] },
        ],
        caption: 'Figure 4.16: Scaling creative output effortlessly using phase-batching.',
      },
    }),
    makeCapcutSlide({
      code: '4.17',
      title: 'Building a Killer Video Editor Portfolio (Zero Excuses Without Clients)',
      body: [
        'Clients never ask what school certificate you printed before asking **for your Portfolio Reel link**! Don\'t wait for paid jobs to build proof—create **4 Diverse Spec Showcase Edits** this week.',
        'Include: 1) **Fast Talking-Head Retention Reel**, 2) **Direct-Response Product/Course Video Ad (`With 3 Hooks!`)**, 3) **2-Speaker Podcast 9:16 Split**, and 4) **Clean Screen-Demo Tech Tutorial**.',
      ],
      bullets: [
        'Lead With Best Work First: Make a punchy **45-second Sizzle Showreel** OR crisp Notion/YouTube Playlist of 4 complete samples.',
        'Include 15-Second **Before/After Timeline Breakdowns** showing raw shaky dull footage transforming into crisp finished color & captions!',
        'Host Portfolio cleanly on Google Drive / Notion / unlisted YouTube Playlist (mobile fast loading!).',
      ],
      notes: 'Showing a 15-second **Before/After Timeline Comparison** (`Raw Clip -> +Radio Cut -> +SFX/B-Roll -> +Color & Captions`) immediately educates non-technical business owners on WHY great editing costs money!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Portfolio Kit',
        dialogTitle: '4-Piece High-Converting Video Editor Portfolio Mix',
        outputBadge: 'Hire-Ready Showcase',
        exportSpecs: [
          { label: 'Sample 01', value: 'High-Retention Talking Reel', badge: 'Hooks + Kinetic Subs' },
          { label: 'Sample 02', value: 'Paid YouTube/Reels Product Ad', badge: 'ROAS Creative Focus' },
          { label: 'Sample 03', value: 'Podcast 16:9 -> 9:16 Split', badge: 'B2B creator staple' },
          { label: 'Sample 04', value: 'Before / After Grading Reel', badge: 'Proves craft visually' },
        ],
        caption: 'Figure 4.17: Four portfolio samples attracting retainers across industries.',
      },
    }),
    makeCapcutSlide({
      code: '4.18',
      title: 'Pricing Video Editing Services: Per-Video vs Monthly Retainers & Ad Bundles',
      body: [
        'Charging cheap per-clip pennies burns out skilled editors quickly. Transition smoothly toward predictable **Monthly Content Retainers** (`e.g., 12 Edited Reels/month` or `4 Long YouTube Videos + 8 Shorts`) OR premium **Ad Creative Packages**.',
        'Pairing **CapCut Ad Editing (Course 09)** with **Google & YouTube Ads Buying (Course 08)** lets you position yourself as a **Video Performance Creative Partner** rather than a replaceable commodity cutter!',
      ],
      bullets: [
        'Starter Freelance Tier: Clean 12–16 Reels monthly retainer with 48-hour turnaround SLA.',
        'YouTube Partner Tier: 4 Long-Form Tutorial Edits + 4 Custom Thumbnails + 8 Repurposed Shorts.',
        'Paid Creative Agency Tier: 6 Modular Ad Hooks + Monthly Iteration based on real CTR/CPA metrics!',
      ],
      notes: 'Always specify deliverables cleanly in proposals: *"Includes 1080p H.264 masters via Google Drive, custom kinetic captions, commercial-safe music, 48h delivery, and 2 revision rounds per batch."*',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Pricing Tiers',
        dialogTitle: 'Freelance & Agency Video Retainer Packaging',
        outputBadge: 'Predictable Monthly Income',
        ribbonButtons: ['1. Monthly Reels Retainer', '2. YouTube Creator Full Pack', '3. Ads + Creative Bundle'],
        caption: 'Figure 4.18: Scaling freelance earnings from per-clip gigs into monthly retainers.',
      },
    }),
    makeCapcutSlide({
      code: '4.19',
      title: 'Cold Outreach & Landing Remote International Editing Clients',
      body: [
        'Instead of spamming `"Hey sir I am video editor please hire me"` to 100 strangers, pick 10 YouTube creators, podcasters, or e-commerce founders posting **great insights inside raw unedited boring videos**—and send them a **free 30-second polished sample cut** of their OWN video!',
        'Seeing their own face transformed with crisp B-Roll, dynamic zooms, `-14 LUFS` audio, and safe-zone captions makes saying YES effortless.',
      ],
      bullets: [
        'Value-First Pitch: Take a 45s clip from their latest public podcast/video -> edit a killer Reel -> send clean Drive link!',
        'Where Clients Hang Out: Upwork, LinkedIn Creators, YouTube Coaches, Shopify Brand Founders, Performance Agencies.',
        'Turnaround Reliability: Delivering 4 hours EARLY builds faster word-of-mouth referrals than any ad.',
      ],
      notes: 'Remember: Performance marketing agencies running Google/YouTube/Meta ads desperately seek reliable CapCut editors who understand **hooks, safe zones, and 48-hour turnaround**—reach out to boutique ad agencies directly!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Outreach',
        dialogTitle: 'The Value-First Sample Cut Outreach Playbook',
        outputBadge: 'High Reply Rate',
        exportSpecs: [
          { label: 'Step 1: Target Prospect', value: 'Coaches / Pods / Brands', badge: 'Great message, plain edit' },
          { label: 'Step 2: Free 30s Demo', value: 'Re-edit Their Latest Clip', badge: 'Zero generic spam!' },
          { label: 'Step 3: Short Pitch', value: '"Made this 30s sample for you"', badge: 'Proves skill in 3 seconds' },
          { label: 'Step 4: Offer Retainer', value: '12 Reels/mo or Ad Hooks', badge: 'Smooth onboarding' },
        ],
        caption: 'Figure 4.19: Landing international and local editing retainers through visible proof.',
      },
    }),
    makeCapcutSlide({
      code: '4.20',
      title: 'Practice Project Review: All 12 Challenges & 4 Capstones Unlocked',
      body: [
        'You now have everything required to pass all **4 Capstone Practice Projects** inside our interactive **CapCut Video Studio**—including Viral Vertical Reel, YouTube Action 3-Hook Ad, Podcast Split-Screen Reframe, and Broadcast Export QA!',
        'Treat every challenge like a real client brief: verify timelines, audio dB balance, safe zones, color calibration, and H.264 delivery settings.',
      ],
      bullets: [
        'Stage 1: Aspect Ratio (`9:16` / `16:9`), FPS (`30`/`60`), Ripple Gap Deletion & J-Cuts.',
        'Stage 2: `-14 LUFS` Audio, Music Ducking (`-20 dB`), SFX & Safe-Zone Auto-Captions.',
        'Stage 3–4: Rec.709 Natural Skin Grade, Speed Ramps, Keyframes & Clean `H.264` Export.',
      ],
      notes: 'Complete every challenge in the Studio tab—earning full Academy XP while verifying zero beginner slips!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'All 4 Capstones',
        dialogTitle: 'CapCut Interactive Studio · Capstone Completion Track',
        outputBadge: '16 Interactive Labs',
        ribbonButtons: ['Capstone 1: Viral Reel', 'Capstone 2: YT Ad Cut', 'Capstone 3: Color & Mix', 'Capstone 4: Client Master'],
        caption: 'Figure 4.20: Overview of all 4 hands-on practice capstones inside Course 09.',
      },
    }),
    makeCapcutSlide({
      code: '4.21',
      title: 'Copyright Ethics, Client NDAs & Raw Footage Backup Hygiene',
      body: [
        'Professional reputation rests on integrity. Always respect **Music & Stock Footage Licenses** (never ship copyrighted commercial songs inside paid ads), honor **Client Confidentiality NDAs** (never leak unreleased product launches on personal TikTok), and back up master client files cleanly.',
        'Once client payment settles and master approval closes cleanly, archive final `.mp4` + project exports on organized cloud/SSD storage for agreed retention periods.',
      ],
      bullets: [
        'Separate Personal Portfolios: Ask polite written permission before showcasing client ad projects publicly.',
        'Clean Invoices & Milestone Deposits: Request 50% upfront on custom retainers/one-offs before heavy production starts.',
        'Backup Rule (3-2-1): Keep critical working timelines backed up safely off a single vulnerable laptop!',
      ],
      notes: 'Clean contracts, honest licensing, and reliable file backups turn casual freelance side-hustles into respected long-term media production businesses.',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Pro Ethics',
        dialogTitle: 'Commercial Licensing, Privacy & Backup Discipline',
        outputBadge: 'Agency Reliability',
        exportSpecs: [
          { label: 'Music Licensing', value: 'Commercial-Cleared Tracks', badge: 'Protects paid ad accounts' },
          { label: 'Client Footage Privacy', value: 'Secure Folders + NDAs', badge: 'No unauthorized leaks' },
          { label: 'Payment Terms', value: 'Clear Invoice + 50% Start', badge: 'Professional boundaries' },
          { label: 'Final Backup', value: 'Master MP4 + Project ZIP', badge: 'Peace of mind' },
        ],
        caption: 'Figure 4.21: Operational habits separating hobbyists from trusted commercial editors.',
      },
    }),
    makeCapcutSlide({
      code: '4.22',
      title: 'Module IV Review: Entering Module V — AI Editing & Capstone Mastery',
      body: [
        'Module IV gave you the complete playbook for viral retention hooks, high-ROAS paid video ads, long-form pacing, crisp tutorials, H.264 exports, client reviews, and freelance packaging.',
        'Finish strong in **Module V**—exploring **CapCut AI Tools, Multi-Camera Syncing, Advanced Keyframe Motion Design, Quality Control Checklists, and Your Final Certification Sprint**!',
      ],
      bullets: [
        'Zero frame-zero silence; 3-layer Hook (Visual + Text + Spoken) locked in 0–3s.',
        'Universal `1080p` `H.264` exports sent via Google Drive / Frame.io (zero WhatsApp compression!).',
        'Ready to harness modern AI acceleration cleanly without sacrificing human taste.',
      ],
      notes: 'Module V rounds out your 110 illustrated slides with advanced workflow accelerators and final client QC polish.',
      visual: {
        kind: 'capcut-captions',
        ribbonTab: 'Module V Next',
        captionPreview: {
          line: 'FINAL MODULE:',
          highlightWord: 'AI + CAPSTONES',
          styleTag: 'Module V · Advanced Motion, AI Tools & Final Certification',
          ratio: '16:9',
        },
        dialogFields: [
          { label: 'Slides Completed So Far', value: '88 / 110', checked: true },
          { label: 'Final Module Unlocking', value: '22 Advanced Slides', checked: true },
        ],
        caption: 'Figure 4.22: Progressing into Module V AI workflows and final QC mastery.',
      },
    }),
  ],

  'course09-mod-5': [
    makeCapcutSlide({
      code: '5.1',
      title: 'Smart AI Acceleration in CapCut Without Losing Human Taste',
      body: [
        'Modern CapCut includes powerful time-saving AI features: **Transcript-Based Text Editing** (delete `"umms"` by deleting words like a Google Doc!), **Auto Cutout**, **Auto Reframe**, **AI Vocal Isolation**, and **Smart Relight**.',
        'Smart editors use AI to crush **boring mechanical cleanup** 5× faster—while keeping human story pacing, music feel, and emotional judgment 100% in the driver\'s seat!',
      ],
      bullets: [
        'Text-Based Editing: Scan full interview transcripts, highlight dead tangents, tap Backspace -> timeline trims automatically!',
        'Filler Word Detection: Flags `"uh"`, `"um"`, and awkward 2-second pauses instantaneously.',
        'Avoid Robotic Auto-Edits: Never hit "One-Click AutoCut" on client brand videos that need intentional narrative build.',
      ],
      notes: 'Text-Based Editing turns a 40-minute raw founder interview into a tight 4-minute script highlight reel in under 12 minutes!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'AI Workflow',
        dialogTitle: 'Transcript Text-Based Editing + Filler Word Cleanup',
        outputBadge: '5x Faster Rough Cut',
        ribbonButtons: ['Transcribe A-Roll', 'Highlight & Delete "Umm"', 'Keep Story Flow Human'],
        timelineTracks: [
          { track: 'DOC EDIT', label: 'Transcript Sync', tone: 'blue', segments: [{ text: 'Delete Sentence Text -> Automatically Deletes Video Clip!', widthPct: 100 }] },
          { track: 'V1 CUT', label: 'Synced Timeline', tone: 'emerald', segments: [{ text: 'Clean Focused Highlight Cut', widthPct: 100 }] },
        ],
        caption: 'Figure 5.1: Using Transcript editing to clean interviews rapidly like text documents.',
      },
    }),
    makeCapcutSlide({
      code: '5.2',
      title: 'Relight, Retouch & Fixing Terrible Low-Light Footage Cleanly',
      body: [
        'Client filmed indoors with a dark shadowy face? Inside CapCut Desktop (**Video -> Basic -> Relight**), drop a subtle virtual directional **Facial Light** onto the subject—OR use subtle **Brightness/Shadows** + **Face Retouch** gently (`5–15` max so skin retains pores and realism!).',
        'Never crank Smooth Skin sliders to `80+` where presenters look like blurry wax statues.',
      ],
      bullets: [
        'Relight Tool: Adds warm directional rim light or fills dark foreground faces cleanly in post.',
        'Retouch Limit (`<= 15`): Gently softens harsh eye shadows or shine while staying totally natural.',
        'Reduce Image Noise: Smooth dark grainy sensor noise conservatively without smearing eyebrow/hair texture.',
      ],
      notes: 'Always inspect eye clarity and natural skin texture at 100% zoom whenever touching Retouch or Noise Reduction sliders.',
      visual: {
        kind: 'capcut-color',
        ribbonTab: 'Relight & Fix',
        dialogTitle: 'Rescuing Underexposed Faces Naturally (No Plastic Wax Skin)',
        outputBadge: 'Natural Texture Safe',
        colorControls: [
          { name: 'AI Virtual Key Relight', value: '+22 Warm Front Fill', pct: 55 },
          { name: 'Smooth Skin Retouch Cap', value: '<= 12 Subtle Only', pct: 18 },
          { name: 'Eye & Teeth Clarity', value: '+8 Clean Pop', pct: 48 },
          { name: 'Shadow Noise Reduction', value: 'Low / Natural', pct: 32 },
        ],
        caption: 'Figure 5.2: Subtle low-light rescue preserving authentic human skin detail.',
      },
    }),
    makeCapcutSlide({
      code: '5.3',
      title: 'Multi-Camera Interview Editing Using Synchronized Audio Tracks',
      body: [
        'Filming podcasts or interviews with **2 Smartphones / Cameras** (`Camera A Wide + Camera B Close-Up`) looks infinitely more engaging than 1 static camera!',
        'Drop **Camera A (`V1`)** and **Camera B (`V2`)**, align both tracks tightly via **Clap Waveform Spikes** (or CapCut **Sync Video to Audio**), mute Camera B\'s scratch audio, and toggle Camera B visibility cleanly on reaction shots and punchlines!',
      ],
      bullets: [
        'Shot Variety: Stay on Wide Shot when gesturing broadly; cut to Close-Up Camera B on intense emotional points!',
        'J-Cut Multi-Cam: Cut to guest reaction Camera B 0.5s BEFORE guest speaks to show natural listening nods!',
        'Color Match First: Run Shot Matching across Camera A & Camera B BEFORE slicing 60 cuts!',
      ],
      notes: 'Always match colors across your full Camera A and Camera B tracks FIRST while each track is still 1 long uncut clip—saving 30 minutes of per-clip grading later!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Multi-Cam',
        dialogTitle: '2-Camera Podcast Cut Switching (Color Matched Before Slicing)',
        outputBadge: 'Clap Synced Frame-0',
        ribbonButtons: ['Sync Waveforms', 'Color Match Cam A/B First', 'Slice Reaction Cuts on V2'],
        timelineTracks: [
          { track: 'V2 CAM B', label: 'Close-Up Angle', tone: 'blue', segments: [{ text: 'Guest Close-Up', widthPct: 30 }, { text: 'Reaction Nod', widthPct: 25 }] },
          { track: 'V1 CAM A', label: 'Wide Base', tone: 'emerald', segments: [{ text: 'Continuous Wide Two-Shot Base + Pro Audio', widthPct: 100 }] },
        ],
        caption: 'Figure 5.3: Multi-camera track switching cleanly layered over a continuous wide base.',
      },
    }),
    makeCapcutSlide({
      code: '5.4',
      title: 'Custom Motion Graphics: Animated Charts, Progress Bars & Scorecards',
      body: [
        'You don\'t need After Effects to build sleek **Progress Retention Bars**, **Animated Money Counters**, or **Slide-Up Bullet Scorecards** inside CapCut!',
        'Combine crisp **Solid Color Shapes (`Stickers/Media Library`)** + **Rectangular Split Masks** + **Ease-Out Position/Scale Keyframes** + crisp **UI Tick/Pop SFX** for custom explainer graphics.',
      ],
      bullets: [
        'Top Retention Progress Bar: Stretch bright Intech-Green thin strip across very top edge keyframed `Scale X: 0% -> 100%` (or Mask wipe left-to-right)!',
        'Checklist Build: Stack 3 checkmarks appearing 0.6s apart synced cleanly with spoken bullet points!',
        'Animated Stat Card: Pair dark translucent rounded box (`Opacity 85%`) behind big bright metric numbers (`+340% ROAS`).',
      ],
      notes: 'Adding clean animated checklist graphics matching exact words spoken aloud (`"Reason 1... Reason 2... Reason 3..."`) improves viewer comprehension and watch duration effortlessly!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Motion GFX',
        dialogTitle: 'Building Progress Bars & Animated Bullet Cards Inside CapCut',
        outputBadge: 'Custom Branded GFX',
        ribbonButtons: ['Mask Wipe Bar 0%->100%', 'Staggered Checklist Cards', 'Ease-Out Curves', 'Pop SFX Sync'],
        timelineTracks: [
          { track: 'T3 STAT', label: 'Point 3', tone: 'amber', segments: [{ text: '3. Verify Results', widthPct: 35 }] },
          { track: 'T2 STAT', label: 'Point 2', tone: 'blue', segments: [{ text: '2. Clean Audio', widthPct: 65 }] },
          { track: 'T1 STAT', label: 'Point 1', tone: 'emerald', segments: [{ text: '1. Sharp Hook (Progress Bar 0% -> 100%)', widthPct: 100 }] },
        ],
        caption: 'Figure 5.4: Staggering custom checklist cards synced with voice timing.',
      },
    }),
    makeCapcutSlide({
      code: '5.5',
      title: 'Typography Hierarchy: Pairing Fonts for Luxury, Tech & Educational Brands',
      body: [
        'Random cartoonish fonts destroy brand credibility instantly. Match typography cleanly to client niche using **Max 2 Complementary Fonts** per project: **1 Display Headline Font** + **1 Ultra-Legible Body/Subtitle Font**.',
        'Stay consistent in **Line Spacing**, **Letter Tracking**, and **All-Caps vs Sentence-Case** rules across every video in a client\'s feed.',
      ],
      bullets: [
        'Tech / SaaS / Analytics: Clean geometric Sans (`Inter`, `Montserrat`, `Plus Jakarta Sans`).',
        'Luxury Fashion / Wellness: Editorial Serif Display (`Playfair`) paired with clean thin Sans.',
        'Sports / High-Energy Ads: Condensed Extra-Bold Uppercase (`Bebas Neue`, `Oswald`) with tight tracking.',
      ],
      notes: 'Watch vertical padding inside text boxes: give headlines comfortable breathing margins from screen edges so rounded smartphone corners never clip top letters!',
      visual: {
        kind: 'capcut-captions',
        ribbonTab: 'Font Pairing',
        captionPreview: {
          line: 'MAX 2 FONTS PER',
          highlightWord: 'BRAND KIT',
          styleTag: 'Consistent Typography Across All Client Deliverables',
          ratio: '16:9',
        },
        dialogFields: [
          { label: 'Tech / Education Pairing', value: 'Plus Jakarta / Montserrat', checked: true },
          { label: 'Luxury / Editorial Pairing', value: 'Playfair + Clean Sans', checked: true },
          { label: 'High-Impact Sports/Ads', value: 'Bebas Neue + Inter', checked: true },
        ],
        caption: 'Figure 5.5: Pairing intentional fonts cleanly by industry brand voice.',
      },
    }),
    makeCapcutSlide({
      code: '5.6',
      title: 'Advanced Keyframe Graph Editing: Elastic Bounce vs Smooth Ease',
      body: [
        'Beyond linear jumps, CapCut Desktop\'s **Keyframe Curve Graphs** (`Right-Click between keyframes -> Show Animation Graph` or **Graphs panel**) control acceleration velocity precisely.',
        'Use **Ease-Out (Fast start, silky slow brake)** when badges slide INTO frame; use **Ease-In (Slow start, fast swoosh)** when badges slide OUT of frame!',
      ],
      bullets: [
        'Entrance = `Ease Out` (arrives snappy, settles gently for eyes to read!).',
        'Exit = `Ease In` (accelerates cleanly off-screen without dragging!).',
        'Micro-Anticipation: Scale `0% -> 106% -> 100%` over 10 frames gives UI icons playful tactile life!',
      ],
      notes: 'Memorize that 1 rule: **Enter on Ease-Out, Exit on Ease-In!** Practically every pro motion designer on earth lives by that single velocity principle.',
      visual: {
        kind: 'capcut-color',
        ribbonTab: 'Velocity Graph',
        dialogTitle: 'Motion Curve Rules (Enter Ease-Out · Exit Ease-In)',
        outputBadge: 'Smooth Agency Motion',
        colorControls: [
          { name: 'Card Entrance Velocity', value: 'Ease-Out (Fast -> Smooth Stop)', pct: 86 },
          { name: 'Card Pop Overshoot (10 frames)', value: '0% -> 106% -> 100%', pct: 92 },
          { name: 'Card Exit Velocity', value: 'Ease-In (Soft Start -> Whip Off)', pct: 74 },
          { name: 'Audio Sync Accent', value: 'Soft Whoosh on Acceleration', pct: 68 },
        ],
        caption: 'Figure 5.6: Shaping natural velocity curves on motion graphics and UI badges.',
      },
    }),
    makeCapcutSlide({
      code: '5.7',
      title: 'Optical Flow & Motion Blur Settings for Ultra-Smooth Playback',
      body: [
        'Turning fast pans or 30fps B-roll into buttery slow motion can look jerky without frame interpolation. CapCut\'s **Optical Flow** synthesizes intermediate frames seamlessly—best suited for smooth simple objects moving over clean backgrounds.',
        'Adding gentle **Motion Blur (`Video -> Motion Blur`)** on fast digital keyframe whip-zooms makes synthetic graphic pans blend seamlessly with real camera lenses!',
      ],
      bullets: [
        'Optical Flow Warning: Check complex fast fence/striped patterns closely—AI interpolation can occasionally create weird ripples around dense grid lines!',
        'Motion Blur Restraint: Keep synthetic Motion Blur moderate (`Blend ~30–50%`) so text stays crisp during movement.',
        'Export Timing Note: Turning on Motion Blur & Optical Flow increases render export times—use intentionally where visual motion benefits most.',
      ],
      notes: 'Spot-check Optical Flow renders frame-by-frame around hands or checkered shirts; if weird warping artifacts appear, switch back to `Frame Blending` or standard speed.',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Optical Flow',
        dialogTitle: 'Smooth Slow-Mo & Keyframe Motion Blur Guidelines',
        outputBadge: 'Artifact-Free Motion',
        exportSpecs: [
          { label: 'Optical Flow Ideal', value: 'Clean 30fps -> 0.5x B-Roll', badge: 'Synthesizes smooth frames' },
          { label: 'Optical Flow Caution', value: 'Inspect Fast Hands / Grids', badge: 'Check for AI ripples' },
          { label: 'Keyframe Motion Blur', value: 'Moderate 35% Blend', badge: 'Natural whip pans' },
          { label: 'Best Hardware Choice', value: 'Shoot 60fps Originally!', badge: 'Always cleanest quality' },
        ],
        caption: 'Figure 5.7: Knowing when Optical Flow helps vs when native 60fps capture rules.',
      },
    }),
    makeCapcutSlide({
      code: '5.8',
      title: 'Repurposing Workflow: 1 Pillar Video -> 8 Omnichannel Assets',
      body: [
        'Smart creators and agencies never film 8 times when 1 clean **10-minute Landscape 16:9 YouTube Episode** holds 8 distinct assets! Build a **Master Repurposing Pipeline** inside CapCut.',
        'Export: `1 Full 16:9 YouTube Master` + `1 YouTube .SRT` + `5 Vertical 9:16 Reels/Shorts` (`Different 0–3s Hooks!`) + `1 4:5 LinkedIn/IG Feed Carousel Cut` + `1 YouTube In-Stream Ad Cut`!',
      ],
      bullets: [
        'Highlight Timecodes During Main Edit: Drop timeline markers (`M`) right over every standalone 45-second golden nugget!',
        'Duplicate Project Before Ratio Swap: Click `Duplicate Project -> Convert 9:16 -> Auto Reframe` cleanly without altering your 16:9 Master!',
        'Adjust Caption Size & Safe Zones specifically for Vertical Mobile viewing!',
      ],
      notes: 'Dropping timeline markers (`M`) while assembling a long 16:9 podcast lets you slice out 5 viral 9:16 Shorts in literally 25 extra minutes afterward!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Repurposing',
        dialogTitle: '1 Pillar Shoot -> 8 Multi-Platform Deliverables',
        outputBadge: 'Maximum Content ROI',
        ribbonButtons: ['16:9 YouTube Master', 'Duplicate -> 9:16 Shorts x5', '4:5 LinkedIn Cut', '60s Paid Ad Edit'],
        timelineTracks: [
          { track: 'PILLAR', label: '16:9 Master', tone: 'emerald', segments: [{ text: 'Marker 1 (Short)', widthPct: 22 }, { text: 'Marker 2 (Ad Clip)', widthPct: 26 }, { text: 'Marker 3 (LinkedIn)', widthPct: 24 }, { text: 'Marker 4 (Short)', widthPct: 28 }] },
        ],
        caption: 'Figure 5.8: Marking reusable goldmine clips during main long-form assembly.',
      },
    }),
    makeCapcutSlide({
      code: '5.9',
      title: 'Creating Clean Product Demos From Screen Captures & Mockup Frames',
      body: [
        'SaaS apps, online academies (like **Intech Digital Academy**!), and digital agencies sell software & dashboards. Recording raw ugly desktop edges with 40 cluttered Chrome tabs ruins luxury perceived value.',
        'Record strict Browser Viewport ONLY (`Hide Bookmarks Bar!`), shrink recorded window to `90%` centered cleanly inside a sleek **Gradient Slate Backdrop (`#0B110F`)**, round corners cleanly (`Mask -> Rectangle -> Corner Radius 18`), and animate mouse-target zooms!',
      ],
      bullets: [
        'Pre-Record Prep: Hide messy desktop icons, close 28 unrelated browser tabs, turn on Do Not Disturb (no embarrassing WhatsApp popups mid-take!).',
        'Crisp Zoom Keyframes: Smooth `100% -> 160%` zoom targeting interactive buttons.',
        'Consistent Device Mockups: Drop recordings cleanly inside laptop/phone PNG frames when pitching ads!',
      ],
      notes: 'Turning on **Do Not Disturb** before recording screen demos saves you from cropping or re-recording when a personal email notification slides into the top-right corner!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'App Showcase',
        dialogTitle: 'Polished SaaS / Course App Demo Mockup Framing',
        outputBadge: 'Clean No-Clutter UI',
        ribbonButtons: ['Hide Chrome Bookmarks', 'Do Not Disturb ON', 'Rounded Corner Mask', 'Dark Emerald Backdrop'],
        caption: 'Figure 5.9: Framing crisp screen recordings inside branded dark presentation canvases.',
      },
    }),
    makeCapcutSlide({
      code: '5.10',
      title: 'Audio Mastering Basics: Final Compression & Peak Limiting Mindset',
      body: [
        'Even without dedicated VST DAWs, CapCut\'s vocal cleanup chain ensures mixes hold energy across headphones, car speakers, and budget phones alike.',
        'Double-check **Loudness Normalization (`-14 LUFS`)** on voiceovers, inspect meter bars so combined Voice + SFX + Music peaks never distort past `-1 dB`, and verify mono compatibility on phone speakers.',
      ],
      bullets: [
        'Speech Intelligibility Test: Play finished video at tiny 15% phone speaker volume—can you STILL understand every single spoken word clearly over music?',
        'Avoid Dynamic Rollercoaster: Never leave one whisper interview clip next to a loud screaming intro!',
        'Verify Tail Fades: Confirm 0.5s–1.2s smooth audio fade-out on closing music.',
      ],
      notes: 'The **"15% Volume Test"** on tiny laptop/phone speakers is practically magic: if voices slice cleanly through background beats at whisper-low speaker volume, your mix is balanced properly.',
      visual: {
        kind: 'capcut-color',
        ribbonTab: 'Master QC',
        dialogTitle: 'Final Master Audio Polish Target Checks',
        outputBadge: '15% Speaker Test Passed',
        colorControls: [
          { name: 'Normalized Spoken Track', value: '-14 LUFS Target', pct: 80 },
          { name: 'Master Output Headroom', value: '-1.5 dB Peak Safe', pct: 88 },
          { name: 'Music Bed Under Speech', value: '-20 dB Clean Duck', pct: 32 },
          { name: 'Whisper-Volume Clarity', value: 'Every Word Crisp', pct: 95 },
        ],
        caption: 'Figure 5.10: Audio balance validation protecting playback clarity on all devices.',
      },
    }),
    makeCapcutSlide({
      code: '5.11',
      title: 'Collaborating With Media Buyers: Naming Ad Cuts & Interpreting ROAS Data',
      body: [
        'Editors who understand ad metrics immediately command higher pay than isolated artists. Ask your client/media buyer after 7 days: *"Which Hook got the highest **3-Second Thumbstop Rate** and **25% Video Hold**?"*',
        'Name every exported variation systematically (`202705_Intech_YT_HookB_StopWaste_9x16_30s.mp4`) and keep a clean spreadsheet tracking **Hook A vs Hook B CTR & CPA**!',
      ],
      bullets: [
        'Low 3s Hold / 25% Retention (<30%) -> Fix visual motion, brightness, or spoken hook line in `0:00–0:05`!',
        'High 3s Hold (>45%) + Low Link CTR (<0.8%) -> Keep winning hook, rewrite weak offer proof or CTA clarity!',
        'Creative Iteration Cycle: Ship 3 fresh winning-inspired hook variations every 2–3 weeks.',
      ],
      notes: 'When an editor proactively emails a client: *"I saw Hook B drove 44% better View Rate—here are 3 new angles expanding Hook B for next week!"*, clients practically NEVER fire that editor!',
      visual: {
        kind: 'gads-keywords',
        ribbonTab: 'Creative ROI',
        dialogTitle: 'Editor x Media Buyer Feedback Loop (Metric -> Edit Fix)',
        outputBadge: 'Data-Driven Editor',
        gridHeaders: ['Ad Metric Signal', 'What Happened', 'Next CapCut Edit Action'],
        gridRows: [
          ['3s Hold / 25% Play < 30%', 'Viewers skipped/swiped immediately', 'Swap 0–3s visual hook, punch-in & cut frame-0 gap'],
          ['Hold > 45% but CTR < 0.8%', 'Engaged viewers lacked click urgency', 'Strengthen 15–40s product proof & spoken End Card CTA'],
          ['CPA Creeping Up After 6 Wks', 'Creative Fatigue across audience', 'Ship 3 fresh opening hooks + fresh music/captions'],
        ],
        caption: 'Figure 5.11: Translating Google/Meta ad diagnostics directly into targeted timeline edits.',
      },
    }),
    makeCapcutSlide({
      code: '5.12',
      title: 'Managing Multiple Clients: Storage, SSDs, Cloud Sync & Archive Discipline',
      body: [
        'Raw 4K smartphone & camera footage swallows 256GB internal laptop drives within weeks! Keep laptops fast by maintaining **>= 25% Free System SSD Space** (CapCut scratch cache stalls badly when disks hit 98% full!).',
        'Use fast external NVMe USB-C SSDs (`1TB–2TB`) for active client footage, empty CapCut render cache monthly (`Settings -> Cache`), and archive finished project ZIPs + Master MP4s cleanly.',
      ],
      bullets: [
        'Monthly Cache Sweep: Clearing old rendered preview cache frees 15GB–60GB safely without touching project files!',
        'Keep Active Edit Files Local/Fast SSD (not slow mechanical Wi-Fi drives causing playback stutter).',
        'Clean Client Offboarding: Maintain clean 90-day archive backup.',
      ],
      notes: 'If CapCut Desktop suddenly freezes or drags even on 1080p clips, check your **C: / Macintosh HD Free Storage** and clear unused **CapCut Cache** inside Settings immediately!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Storage Health',
        dialogTitle: 'System Performance & Archive Hygiene Checklist',
        outputBadge: 'Zero Lag Workflow',
        exportSpecs: [
          { label: 'Free Boot Drive Rule', value: '>= 25% Free SSD', badge: 'Prevents timeline freeze' },
          { label: 'Cache Cleanup', value: 'Clear Monthly in Settings', badge: 'Reclaims 20–60 GB' },
          { label: 'Active Media Drive', value: 'Fast USB-C NVMe SSD', badge: 'Smooth 4K scrub' },
          { label: 'Project Archive', value: 'Masters + CapCut Package', badge: 'Safe 90d client backup' },
        ],
        caption: 'Figure 5.12: Storage and cache habits maintaining silky-smooth editing speed.',
      },
    }),
    makeCapcutSlide({
      code: '5.13',
      title: 'The 12-Point Pre-Export Quality Control (QC) Inspection',
      body: [
        'Sending an un-reviewed edit with one spelling mistake (`"In-Tech Acadmey"`), a 2-frame black flash, or a muted track makes clients doubt your thoroughness.',
        'Run a rapid **Full-Screen Uninterrupted Watch-Through** before every delivery checking Vision, Captions, Audio, Branding, and Ratios!',
      ],
      bullets: [
        'QC 1–3 (Video): Zero black gaps between V1 clips; no un-stabilized edge borders; clean color matching across cuts.',
        'QC 4–6 (Text/Safe Zones): Every subtitle proofread word-for-word; top/bottom graphics sit inside 9:16 Safe Zones.',
        'QC 7–9 (Audio): No scratch double-echoes; `-14 LUFS` uniform voice; music ducked cleanly (`-20 dB`) with tail fade.',
        'QC 10–12 (Privacy/Export): All client sensitive info blurred; `1080p` `H.264` `.mp4` played end-to-end AFTER export!',
      ],
      notes: 'CRITICAL RULE: Watch the **final exported `.mp4` file in VLC/QuickTime** (even just scrubbing spots & edges) BEFORE uploading to clients! Occasionally exports glitch on a corrupted font or third-party transition—catching it locally saves huge embarrassment!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: '12-Point QC',
        dialogTitle: 'Zero-Mistake Pre-Client Export Sign-Off',
        outputBadge: 'Watch Final MP4 First!',
        exportSpecs: [
          { label: 'Visual Continuity', value: '0 Black Frame Gaps', badge: 'Matched skin & horizons' },
          { label: 'Captions & Safe Zones', value: '100% Proofread Copy', badge: 'Clear of TikTok/YT UI' },
          { label: 'Audio & Licensing', value: 'Normalized + Ad-Safe', badge: '15% Speaker Test OK' },
          { label: 'Post-Render Spot Check', value: 'Play Exported .mp4', badge: 'Before Drive Upload!' },
        ],
        caption: 'Figure 5.13: Final quality gate preventing typos, black flashes, or broken exports.',
      },
    }),
    makeCapcutSlide({
      code: '5.14',
      title: 'CapCut Studio Capstone #1 Walkthrough: High-Retention Vertical Reel',
      body: [
        'Let\'s preview your 4 Studio Capstone Projects inside the **CapCut Video Studio** tab! In **Capstone 1 (Viral Vertical Reel)**, configure a `9:16` timeline (`30fps`), verify Safe Zone guides ON, strip timeline gaps, apply a J-Cut offset, select bold kinetic captions, normalize vocals, duck music (`<= -18 dB`), and set `1080p H.264` High Bitrate export!',
        'Watch the live frame monitor and multi-track timeline respond instantaneously as you dial every setting.',
      ],
      bullets: [
        'Tests full short-form pacing + audio + caption safety mastery.',
        'Automated rules validate each requirement individually with clear pass/fix indicators.',
        'Awards `+50 Academy XP` toward your studio tracker!',
      ],
      notes: 'Open **"CapCut Video Studio"** anytime right above the slides to launch Challenge 01 through Capstone 4!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Capstone 1',
        dialogTitle: 'CapCut Studio Capstone #1: High-Retention 9:16 Viral Reel',
        outputBadge: '9:16 · Safe Zone ON',
        ribbonButtons: ['9:16 Aspect', 'Ripple Delete Gaps', 'J-Cut Offset', 'Duck Music -20dB', '1080p H.264'],
        caption: 'Figure 5.14: Capstone 1 short-form editing challenge parameters.',
      },
    }),
    makeCapcutSlide({
      code: '5.15',
      title: 'CapCut Studio Capstone #2 Walkthrough: YouTube Action Video Ad Cut',
      body: [
        'In **Capstone 2 (YouTube In-Stream / Ad Creative)**, pair Course 08 + Course 09 directly: set `16:9` widescreen (`30fps`), eliminate dead frame-zero silence, balance crisp dialogue (`-14 LUFS`) over ad-safe instrumental ducked `-20 dB`, turn on legible subtitles, and apply gentle natural Rec.709 color.',
        'Proves you can deliver direct-response creative ready for live YouTube Ads traffic!',
      ],
      bullets: [
        'Aligns aspect ratio (`16:9`), pacing, legible text, and clean H.264 master encoding.',
        'Reinforces why audio clarity + fast visual opening hooks dominate paid ad CTR.',
        'Zero external placeholder files needed—interactive timeline tracks everything cleanly.',
      ],
      notes: 'Practicing creative engineering in a structured studio guarantees consistent deliverables across both Reels and widescreen YouTube ads.',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: 'Capstone 2',
        dialogTitle: 'CapCut Studio Capstone #2: 16:9 Paid YouTube Ad Creative',
        outputBadge: 'Ad-Ready Master',
        timelineTracks: [
          { track: 'T1', label: 'Bold Subs', tone: 'amber', segments: [{ text: 'Muted-Scroll Readable Kinetic Captions', widthPct: 100 }] },
          { track: 'V1/V2', label: 'Hook + Demo', tone: 'emerald', segments: [{ text: '0–5s Hook', widthPct: 24 }, { text: 'Screen Demo + Proof', widthPct: 50 }, { text: 'CTA Hold', widthPct: 26 }] },
          { track: 'A1/A3', label: 'Mix', tone: 'blue', segments: [{ text: '-14 LUFS Narration + -20dB Safe Beat', widthPct: 100 }] },
        ],
        caption: 'Figure 5.15: Capstone 2 widescreen paid ad structure.',
      },
    }),
    makeCapcutSlide({
      code: '5.16',
      title: 'CapCut Studio Capstone #3 & #4 Walkthrough: Color/Slow-Mo & Master Export',
      body: [
        'In **Capstone 3**, rescue a dim `60fps` handheld product clip: set `0.5x` smooth Optical Flow slow-motion, balance Exposure (`+6..+14`), Contrast (`+10..+20`), and restrained natural Saturation (`+4..+14`), keeping audio clean.',
        'In **Capstone 4 (Full Commercial Master Delivery)**, integrate every pro rule—Ratio, Safe Zones, Keyframes, J-Cut, Normalized Voice + Ducked Music + SFX, Natural Grade, and Google-Drive-ready `1080p/4K H.264 High Bitrate` delivery!',
      ],
      bullets: [
        'Capstone 3 masters frame rates, speed curves, and natural color calibration.',
        'Capstone 4 validates end-to-end executive delivery quality.',
        'Finish all 12 Guided Challenges + 4 Capstones for full Studio Mastery!',
      ],
      notes: 'Repeat Capstones if you want to explore how changing exposure, bitrate, or ducking dB shifts live simulator output metrics.',
      visual: {
        kind: 'capcut-color',
        ribbonTab: 'Capstones 3–4',
        dialogTitle: 'Studio Capstones 3–4 Calibration & Final Delivery',
        outputBadge: 'Full Studio Mastery',
        colorControls: [
          { name: '60fps Smooth Speed Ramp', value: '0.5x Hero Slow-Mo', pct: 85 },
          { name: 'Rec.709 Natural Color', value: 'Balanced Contrast + Skin', pct: 90 },
          { name: 'Dynamic Voice vs Music Gap', value: '>= 16 dB Clear Separation', pct: 92 },
          { name: 'Final Client MP4 Encoding', value: 'H.264 High Bitrate', pct: 100 },
        ],
        caption: 'Figure 5.16: Final color, speed, audio, and encoding benchmarks in Capstones 3 & 4.',
      },
    }),
    makeCapcutSlide({
      code: '5.17',
      title: 'Editing Career Paths: Freelance, Agency Creative, Content Producer & Ads Specialist',
      body: [
        'Where does CapCut & Commercial Video Mastery take your career? You hold four high-demand paths immediately accessible from a laptop in Nigeria or anywhere globally:',
        '1) **Short-Form Retainer Editor** for creators & CEOs; 2) **Performance Creative Editor** for Google/Meta Ad agencies; 3) **YouTube Channel Producer**; 4) **Full-Stack Growth Marketer** (running BOTH Course 08 Ads + Course 09 Edits)!',
      ],
      bullets: [
        'Remote Global Demand: Short-form Reels/Shorts editing remains one of the fastest remote skills to monetize quickly.',
        'Compounding Edge: Knowing storytelling + sound + ads makes you dramatically harder to replace than basic template cutters!',
        'Build Daily Consistency: Edit 3 practice pieces a week until speed & taste feel second nature.',
      ],
      notes: 'Don\'t underprice yourself forever once you master **Hooks, Clean Audio, Safe Zones, and Color**—brands gladly pay well for editors who deliver reliable results on schedule with zero babysitting!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Career Paths',
        dialogTitle: '4 High-Growth Career Tracks From CapCut Mastery',
        outputBadge: 'Remote & Agency Ready',
        exportSpecs: [
          { label: 'Creator Retainer Editor', value: '12–20 Reels / Month', badge: 'Recurring contracts' },
          { label: 'Performance Ad Editor', value: 'Multi-Hook Ad Batches', badge: 'High-value e-comm/tech' },
          { label: 'YouTube Channel Partner', value: 'Long-Form + Shorts', badge: 'Thumbnails + SEO .SRT' },
          { label: 'Full-Stack Ads + Video', value: 'Course 08 + Course 09', badge: 'Maximum agency retainer' },
        ],
        caption: 'Figure 5.17: Career monetization avenues unlocked by modern commercial video editing.',
      },
    }),
    makeCapcutSlide({
      code: '5.18',
      title: '30-Day Habit Sprint: Going From Learner to Paid Commercial Editor',
      body: [
        'Follow a clear **30-Day Execution Plan**: **Week 1** finish all 110 illustrated slides, 16 Video Studio projects & exams; **Week 2** film & edit 4 diverse portfolio showcase samples; **Week 3** package a sleek Google Drive / Notion reel link; **Week 4** send 15 custom free 30-second sample re-edits to targeted founders and agencies!',
        'Consistency over 30 focused days transforms beginners into confident paid professionals.',
      ],
      bullets: [
        'Week 1: Complete Course 09 Capstones + 500 Assessment Questions (`>= 70%`).',
        'Week 2: Shoot/Edit 4 showcase deliverables (Vertical Reel, Product Ad, Podcast Split, App Screen Demo).',
        'Week 3–4: Launch clean portfolio link + deliver customized 30s outreach audits!',
      ],
      notes: 'Keep saving inspiring high-CTR ads and smooth transitions you spot scrolling TikTok/YouTube into a swipe-file folder (`Inspiration_Hooks`) so creative ideas never dry up!',
      visual: {
        kind: 'capcut-timeline',
        ribbonTab: '30-Day Sprint',
        dialogTitle: '30-Day Launch Roadmap From Academy Graduate to Client Work',
        outputBadge: 'Action Blueprint',
        timelineTracks: [
          { track: 'WEEK 1', label: 'Course + Labs', tone: 'emerald', segments: [{ text: '110 Slides + 16 Video Studio Projects + 70%+ Exams', widthPct: 100 }] },
          { track: 'WEEK 2', label: 'Portfolio', tone: 'blue', segments: [{ text: 'Produce 4 Diverse Showcase Pieces + Before/After Reel', widthPct: 100 }] },
          { track: 'WKS 3–4', label: 'Outreach', tone: 'amber', segments: [{ text: 'Send 15 Value-First Sample Edits -> Book First Retainers!', widthPct: 100 }] },
        ],
        caption: 'Figure 5.18: Structured 4-week post-graduation execution sprint.',
      },
    }),
    makeCapcutSlide({
      code: '5.19',
      title: 'Quick Keyboard Shortcuts & CapCut Cheat Sheet Summary',
      body: [
        'Pin these essential CapCut Desktop habits right beside your monitor during editing sprints until every shortcut happens subconsciously without glancing down.',
        'Speed frees mental creativity so you spend energy refining pacing and story rather than clicking nested menus.',
      ],
      bullets: [
        '`Space`: Play / Pause | `Ctrl + B`: Split Clip | `Q` / `W`: Ripple Trim Left / Right.',
        '`Ctrl + +` / `-`: Timeline Zoom | `Alt + Drag`: Duplicate Clip | `Alt + G`: Compound Clip.',
        '`M`: Drop Beat/Topic Marker | `Freeze`: Lock Dramatic Frame | `Loudness Normalization`: -14 LUFS.',
      ],
      notes: 'Practice strictly using the left hand on `Q`, `W`, `Ctrl+B`, and `Space` while the right hand steers the mouse—your editing speed doubles inside 3 sessions!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Cheat Sheet',
        dialogTitle: 'Essential CapCut Desktop Speed Reference',
        outputBadge: 'Print & Pin Beside Screen',
        exportSpecs: [
          { label: 'Split / Trim Ripple', value: 'Ctrl+B · Q · W', badge: 'Instant rough cut' },
          { label: 'Duplicate / Group', value: 'Alt+Drag · Alt+G', badge: 'Compound cleanly' },
          { label: 'Waveform Zoom', value: 'Ctrl + / Ctrl -', badge: 'Zero-click cuts' },
          { label: 'Audio Target', value: '-14 LUFS Voice / -20dB Bed', badge: 'Clean smartphone clarity' },
        ],
        caption: 'Figure 5.19: Core CapCut shortcuts and targets summary.',
      },
    }),
    makeCapcutSlide({
      code: '5.20',
      title: 'How Course 09 Complements Web, Excel & Google Ads at Intech Academy',
      body: [
        'Look at the rare full-stack digital toolkit you can showcase inside Intech Digital Academy: **MS-Office & Excel Mastery** (numbers & business logic), **HTML/CSS/React Web Design** (high-converting landing pages), **Google & YouTube Ads** (targeted buyer traffic), and **CapCut Video Editing** (high-retention creative persuasion)!',
        'Very few learners ever bridge analytical rigor with persuasive creative storytelling—that combination opens extraordinary doors.',
      ],
      bullets: [
        'Course 06 (Excel): Track campaign/creator KPIs & unit economics effortlessly.',
        'Course 08 (Google & YouTube Ads): Turn your crisp CapCut edits into scalable profitable traffic.',
        'Course 09 (CapCut Video): Craft hooks, tutorials, ads, and reels people finish watching.',
      ],
      notes: 'Check the **Courses** catalog anytime if you haven\'t unlocked our Google & YouTube Ads or Excel Mastery tracks yet—they share unified certificate progress in your Student Portal!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Full Skill Stack',
        dialogTitle: 'Intech Digital Career Stack Synergy',
        outputBadge: 'Complete Growth Toolkit',
        ribbonButtons: ['Course 06: Excel Data', 'Course 08: Google & YT Ads', 'Course 09: CapCut Video Craft'],
        caption: 'Figure 5.20: Combining data, paid traffic, and video production skills.',
      },
    }),
    makeCapcutSlide({
      code: '5.21',
      title: 'Preparing for Your Module Set A & Set B Certification Assessments',
      body: [
        'To unlock your official verifiable **Intech Digital Academy PDF Certificate** for **Video Editing & CapCut Edit**, clear **>= 70% (35/50)** across your module Set A & Set B tests AND complete the hands-on interactive practice projects in the Video Studio!',
        'Every exam question tests realistic timeline judgment—like why `60fps` matters for `0.5x` slow motion, why `-20 dB` ducking protects speech, why `Adjustment Layers` sit under logos, and why WhatsApp document transfers preserve `H.264` sharpness.',
      ],
      bullets: [
        'Review Module Summaries & Instructor Notes before launching timed Exam Mode.',
        'Use Set A to test core mastery; use Set B for additional fresh scenarios (+150 XP each!).',
        'Download formatted PDF Certificates straight from the Student Portal!',
      ],
      notes: 'Take your time reading each question carefully—just like checking a timeline before export, spotting one subtle detail (`H.264` vs `HEVC`, `J-Cut` vs `L-Cut`) guarantees top exam scores!',
      visual: {
        kind: 'capcut-export',
        ribbonTab: 'Exam Prep',
        dialogTitle: 'Course 09 Certification Requirements Summary',
        outputBadge: '500 Exam Questions',
        exportSpecs: [
          { label: 'Illustrated Curriculum', value: '110 Illustrated Slides', badge: '5 Modules Complete' },
          { label: 'Interactive Studio', value: '12 Challenges + 4 Capstones', badge: 'Live QA Checkpoints' },
          { label: 'Pass Benchmark', value: '>= 70% (35 / 50)', badge: 'Across Set A & Set B' },
          { label: 'Verified Credential', value: 'Printable PDF Certificate', badge: 'Intech Digital Academy' },
        ],
        caption: 'Figure 5.21: Readiness checklist for your Course 09 PDF certification.',
      },
    }),
    makeCapcutSlide({
      code: '5.22',
      title: 'Course 09 Complete: Launch the CapCut Practice Studio & Ship Great Edits!',
      body: [
        'Congratulations on finishing all **110 illustrated slides** of **Video Editing & CapCut Edit**! From FPS/Aspect Ratios, `Q/W` speed trimming, and J-cuts to `-14 LUFS` audio mixing, kinetic Safe-Zone subtitles, natural Rec.709 color grading, masks, retention hooks, and crisp `H.264` delivery—you now possess practical industry-grade editing craft.',
        'Open the **"CapCut Video Studio"** lab right above this study area to pass all 16 hands-on challenges & capstones, then clear Set A & Set B module exams to claim your verified PDF Certificate!',
      ],
      bullets: [
        'Launch "CapCut Video Studio" -> Pass 12 Challenges + 4 Capstone Projects.',
        'Complete Set A & Set B module quizzes (`70%+`) to earn +150 XP per set.',
        'Post your learning story on the Student Portal Testimonials showcase after graduating!',
      ],
      notes: 'We cannot wait to see the reels, tutorials, documentaries, and profitable ad creatives you cut—happy editing from Intech Digital Academy!',
      visual: {
        kind: 'capcut-workspace',
        ribbonTab: 'Course Complete',
        dialogTitle: 'Course 09 Mastery Achieved · Start Practice Studio & Final Exams',
        outputBadge: '110 Illustrated Slides Done',
        ribbonButtons: ['Open CapCut Practice Lab', 'Take Module Set A Test', 'Download PDF Certificate'],
        timelineTracks: [
          { track: 'T1 DONE', label: '110 Slides', tone: 'amber', segments: [{ text: 'All 5 Modules Mastered!', widthPct: 100 }] },
          { track: 'LABS', label: '16 Projects', tone: 'emerald', segments: [{ text: 'Open CapCut Video Studio -> Pass 4 Capstones', widthPct: 100 }] },
          { track: 'CERT', label: 'Final Exam', tone: 'blue', segments: [{ text: 'Score 70%+ Across Modules -> Earn PDF Certificate!', widthPct: 100 }] },
        ],
        caption: 'Figure 5.22: Ready to verify your editing skills in the interactive Studio and final tests.',
      },
    }),
  ],
};
