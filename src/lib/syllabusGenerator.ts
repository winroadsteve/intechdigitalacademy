import type { CourseCatalogItem } from '../types/academy';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getCourseLabHighlights(courseId: CourseCatalogItem['id']): string[] {
  if (courseId === 'course01') {
    return [
      '16-Step Interactive Computer & Digital Basics Lab',
      'Hardware, Peripherals, Operating System & Safe Sign-In Drills',
      'File Systems & Web Browsing Workflow Checklists',
    ];
  }
  if (courseId === 'course02') {
    return [
      '320 Illustrated Slides (80 per Module) covering Semantic HTML5, CSS3 Core, Flexbox/Grid RWD, Motion, A11y, SEO & Deployment with Visual Diagrams & Instructor Notes',
      '20 Step-by-Step Interactive HTML5 & CSS3 Coding Challenges inside the Live Split-Pane Studio',
      'Guided Responsive Page Projects (DOM Trees, Cascade, Box Model, Grid Bento, Container Queries & Core Web Vitals)',
    ];
  }
  if (courseId === 'course03') {
    return [
      'JavaScript Problem-Solving Exercises & DOM Interaction Projects',
      'REST API Integration & React Component Architecture Labs',
      'Git Version Control & Deployment Workflow Training',
    ];
  }
  if (courseId === 'course04') {
    return [
      'Structured AI Prompt Engineering & Google AI Studio Prototyping',
      'AI-Assisted Responsive Website Launching Projects',
      'Practical Short-Form Video Production & Editing Workflows',
    ];
  }
  if (courseId === 'course05') {
    return [
      'Windows 10/11 File & System Productivity Labs',
      'Microsoft Word Corporate Formatting, Styles & Mail Merge Clinics',
      'PowerPoint Slide Design & Persuasive Pitch Deck Exercises',
    ];
  }
  if (courseId === 'course06') {
    return [
      'Live Browser Excel Formula Lab (XLOOKUP, SUMIFS, IF & Dynamic Arrays)',
      'Data Cleaning, PivotTables & Automated Management Dashboards',
      'Practical Payroll, Inventory & Branch Sales Spreadsheet Projects',
    ];
  }
  if (courseId === 'course08') {
    return [
      '110 Illustrated Slides with Google Ads / YouTube / GA4 Screen Diagrams & Instructor Notes',
      '16 Interactive Campaign Practice Projects (Search STAGs, RSAs, GTM/GA4 Conversions, YouTube ABCD, Shorts & PMax)',
      'Live Campaign Configurator, SERP/YouTube Preview, Quality Score & ROAS Simulation Telemetry',
    ];
  }
  if (courseId === 'course09') {
    return [
      '110 Illustrated Slides with CapCut Multi-Track, Waveform & Color Wheel Diagrams + Instructor Notes',
      '16 Interactive CapCut Studio Projects (9:16 Safe Zones, J/L Cuts, -14 LUFS Loudness, Color Order & Commercial Exports)',
      'Live Visual Track Stack, Real-Time CSS Filter Monitor & Retention/Audio/Export Telemetry',
    ];
  }
  return [
    '6 Interactive Cybersecurity Defense Missions & Phishing Inspection Drills',
    'CIA Triad, Zero Trust, IAM & Least-Privilege Access Architecture',
    'Network Defense, Incident Triage & Cloud Security Scenarios',
  ];
}

export function buildPrintableSyllabusHtml(course: CourseCatalogItem): string {
  const highlights = getCourseLabHighlights(course.id);
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const totalCourseSlides =
    course.id === 'course02'
      ? 320
      : course.id === 'course06'
      ? 64
      : course.id === 'course05' || course.id === 'course08' || course.id === 'course09'
      ? 110
      : course.totalModules * 20;
  const slideDepthLabel =
    course.id === 'course02'
      ? '320 Illustrated Slides (80/Mod)'
      : course.id === 'course06'
      ? '64 Illustrated Slides (16/Mod)'
      : course.id === 'course05'
      ? '50 Word Slides + 60 Office Slides'
      : course.id === 'course08' || course.id === 'course09'
      ? '110 Illustrated Slides (22/Mod)'
      : '20 Slides / Module';

  const modulesHtml = course.modules
    .map((mod) => {
      const modSlides =
        course.id === 'course02'
          ? 80
          : course.id === 'course06'
          ? 16
          : course.id === 'course08' || course.id === 'course09'
          ? 22
          : mod.id === 'course01-mod-3'
          ? 50
          : 20;
      const objectivesHtml = mod.learningObjectives
        .map((obj) => `<li>${escapeHtml(obj)}</li>`)
        .join('');
      const sectionsHtml = mod.sections
        .map(
          (sec) => `
          <div class="topic-item">
            <span class="topic-code">${escapeHtml(sec.code)}</span>
            <span class="topic-title">${escapeHtml(sec.title)}</span>
          </div>`
        )
        .join('');

      return `
      <section class="module-card">
        <div class="module-head">
          <div>
            <p class="module-kicker">Module ${escapeHtml(mod.romanNumeral)} &bull; ${modSlides} Slides</p>
            <h3>${escapeHtml(mod.title)}</h3>
            <p class="module-sub">${escapeHtml(mod.subtitle)}</p>
          </div>
          <span class="module-pill">${mod.setA.length + mod.setB.length} Test Questions</span>
        </div>
        <div class="module-grid">
          <div>
            <h4>Learning Objectives</h4>
            <ul>${objectivesHtml}</ul>
          </div>
          <div>
            <h4>Curriculum Topics Covered (${mod.sections.length})</h4>
            <div class="topics-list">${sectionsHtml}</div>
          </div>
        </div>
      </section>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(course.code)} Syllabus - ${escapeHtml(course.title)} | Intech Digital Academy</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 24px;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #132a16;
      background: #fafdfa;
      line-height: 1.5;
    }
    .sheet {
      max-width: 900px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #c8e6c9;
      border-radius: 12px;
      padding: 32px;
    }
    .header {
      border-bottom: 3px solid #2e7d32;
      padding-bottom: 20px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 20px;
      flex-wrap: wrap;
    }
    .brand-tag {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #2e7d32;
      margin: 0 0 6px;
    }
    h1 {
      margin: 0 0 6px;
      font-size: 26px;
      color: #132a16;
      line-height: 1.2;
    }
    .subtitle {
      margin: 0;
      font-size: 14px;
      color: #4b6650;
      max-width: 600px;
    }
    .badge-box {
      background: #e8f5e9;
      color: #1b5e20;
      border: 1px solid #81c784;
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 12px;
      font-weight: 700;
      text-align: right;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }
    .meta-card {
      background: #f1f8f2;
      border: 1px solid #c8e6c9;
      border-radius: 8px;
      padding: 12px;
    }
    .meta-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      color: #2e7d32;
      letter-spacing: 0.05em;
    }
    .meta-value {
      font-size: 14px;
      font-weight: 800;
      color: #132a16;
      margin-top: 2px;
    }
    .section-title {
      font-size: 16px;
      font-weight: 800;
      color: #1b5e20;
      margin: 24px 0 10px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .overview-box {
      background: #f1f8f2;
      border: 1px solid #c8e6c9;
      border-radius: 8px;
      padding: 16px;
      font-size: 13.5px;
    }
    .overview-box ul {
      margin: 10px 0 0;
      padding-left: 18px;
    }
    .overview-box li {
      margin-bottom: 4px;
    }
    .module-card {
      border: 1px solid #c8e6c9;
      border-radius: 10px;
      padding: 18px;
      margin-bottom: 16px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .module-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      border-bottom: 1px solid #e8f5e9;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .module-kicker {
      margin: 0;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      color: #2e7d32;
    }
    .module-head h3 {
      margin: 2px 0;
      font-size: 17px;
      color: #132a16;
    }
    .module-sub {
      margin: 0;
      font-size: 12.5px;
      color: #4b6650;
    }
    .module-pill {
      background: #e8f5e9;
      color: #1b5e20;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 6px;
      white-space: nowrap;
    }
    .module-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }
    .module-grid h4 {
      margin: 0 0 8px;
      font-size: 12px;
      text-transform: uppercase;
      color: #1b5e20;
    }
    .module-grid ul {
      margin: 0;
      padding-left: 16px;
      font-size: 12.5px;
      color: #1e3a23;
    }
    .module-grid li {
      margin-bottom: 4px;
    }
    .topics-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .topic-item {
      font-size: 12.5px;
      color: #1e3a23;
    }
    .topic-code {
      font-family: ui-monospace, monospace;
      font-weight: 700;
      color: #2e7d32;
      margin-right: 6px;
    }
    .footer {
      margin-top: 28px;
      padding-top: 16px;
      border-top: 1px solid #c8e6c9;
      font-size: 12px;
      color: #4b6650;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .sheet {
        border: none;
        padding: 0;
      }
    }
  </style>
</head>
<body>
  <main class="sheet">
    <header class="header">
      <div>
        <p class="brand-tag">Intech Digital Academy &bull; Official Curriculum Syllabus</p>
        <h1>${escapeHtml(course.code)}: ${escapeHtml(course.title)}</h1>
        <p class="subtitle">${escapeHtml(course.subtitle)}</p>
      </div>
      <div class="badge-box">
        <div>${escapeHtml(course.trackLabel)}</div>
        <div style="font-weight: 500; margin-top: 3px;">Jos, Lagos &amp; Live Online</div>
      </div>
    </header>

    <section class="meta-grid">
      <div class="meta-card">
        <div class="meta-label">Total Modules</div>
        <div class="meta-value">${course.totalModules} Module${course.totalModules > 1 ? 's' : ''} (${totalCourseSlides} Slides)</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">Lesson Depth</div>
        <div class="meta-value">${slideDepthLabel}</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">Assessment Bank</div>
        <div class="meta-value">${course.totalQuestions} Questions</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">Pass Benchmark</div>
        <div class="meta-value">70% Graded Score</div>
      </div>
    </section>

    <h2 class="section-title">Program Overview &amp; Practical Labs</h2>
    <div class="overview-box">
      <p style="margin: 0;"><strong>Who This Track Is For:</strong> ${escapeHtml(course.audienceNote)}</p>
      <ul>
        ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        <li>Set A Practice Mode (guided feedback) + Set B Timed Assessment per module</li>
      </ul>
    </div>

    <h2 class="section-title">Module-by-Module Curriculum Breakdown</h2>
    ${modulesHtml}

    <footer class="footer">
      <div>Intech Digital Academy &bull; Jos, Plateau State &amp; Lagos, Nigeria &bull; +234 803 555 0192</div>
      <div>Generated ${escapeHtml(generatedDate)} &bull; admissions@intechdigitalacademy.ng</div>
    </footer>
  </main>
</body>
</html>`;
}

export function downloadPrintableSyllabusHtml(course: CourseCatalogItem): void {
  const html = buildPrintableSyllabusHtml(course);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = course.code.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `Intech-${slug}-Curriculum-Syllabus.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
