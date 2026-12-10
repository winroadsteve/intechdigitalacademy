import type { RwdClassModule } from '../../types/rwdLab';

const SAMPLE_PET_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 200'><rect width='320' height='200' rx='18' fill='%23ecfdf5'/><circle cx='160' cy='105' r='52' fill='%23f59e0b'/><polygon points='118,74 134,36 152,64' fill='%23d97706'/><polygon points='202,74 186,36 168,64' fill='%23d97706'/><circle cx='142' cy='96' r='6' fill='%230f172a'/><circle cx='178' cy='96' r='6' fill='%230f172a'/><ellipse cx='160' cy='112' rx='8' ry='5' fill='%23be123c'/><text x='160' y='182' font-family='sans-serif' font-size='14' font-weight='700' text-anchor='middle' fill='%23064e3b'>Campus Mascot Portrait</text></svg>";

const SAMPLE_GALLERY_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 280'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23059669'/><stop offset='100%' stop-color='%230f172a'/></linearGradient></defs><rect width='400' height='280' fill='url(%23g)'/><circle cx='300' cy='80' r='36' fill='%23fbbf24' opacity='0.9'/><polygon points='0,280 140,140 260,280' fill='%2310b981' opacity='0.5'/><polygon points='140,280 280,120 400,280' fill='%2334d399' opacity='0.4'/></svg>";

export const RWD_STAGE_1_AND_2: RwdClassModule[] = [
  {
    id: 'rwd-class-01',
    number: 1,
    stage: 1,
    stageTitle: 'HTML5, CSS Styling & Forms',
    kind: 'workshop',
    title: 'Semantic HTML5: Campus Pet Adoption Page',
    shortTitle: 'Pet Adoption HTML5',
    conceptSummary:
      'Practice core HTML5 elements—headings, paragraphs, semantic sections, accessible images, links, figures, lists, and adoption inquiry forms.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c01-s1',
        stepNumber: 1,
        title: 'Main Heading & Semantic Container',
        instruction:
          'Inside the starter <main> landmark, add a main <h1> heading with the text "Intech Pet Adoption" and a <section> element below it.',
        hint: 'Place <h1>Intech Pet Adoption</h1> and <section></section> inside <main>.',
        focusFile: 'html',
        starterHtml: `<main>
  <!-- Add your main heading and first section below -->
  
</main>`,
        starterCss: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 24px;
  background: #f8fafc;
  color: #0f172a;
}
main {
  max-width: 680px;
  margin: 0 auto;
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
}`,
        checks: [
          {
            id: 'c01-s1-1',
            description: 'Include a <main> landmark element',
            rule: { type: 'selector-exists', selector: 'main' },
          },
          {
            id: 'c01-s1-2',
            description: 'Add an <h1> heading containing "Intech Pet Adoption"',
            rule: { type: 'selector-text', selector: 'main h1', contains: 'Intech Pet Adoption' },
          },
          {
            id: 'c01-s1-3',
            description: 'Include a semantic <section> element inside <main>',
            rule: { type: 'selector-exists', selector: 'main section' },
          },
        ],
        xpReward: 20,
      },
      {
        id: 'c01-s2',
        stepNumber: 2,
        title: 'Subheading, Paragraph & External Link',
        instruction:
          'Inside your <section>, add an <h2> saying "Meet Our Companions" and a <p> containing a link <a href="https://example.org" target="_blank" rel="noopener noreferrer">Browse Gallery</a>.',
        hint: 'Ensure target="_blank" and rel="noopener noreferrer" are set on your anchor tag.',
        focusFile: 'html',
        starterHtml: `<main>
  <h1>Intech Pet Adoption</h1>
  <section>
    <!-- Add h2, paragraph, and external anchor link -->
    
  </section>
</main>`,
        starterCss: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 24px;
  background: #f8fafc;
  color: #0f172a;
}
main {
  max-width: 680px;
  margin: 0 auto;
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
}
a { color: #059669; font-weight: 600; }`,
        checks: [
          {
            id: 'c01-s2-1',
            description: 'Add an <h2> inside <section>',
            rule: { type: 'selector-text', selector: 'section h2', minLength: 4 },
          },
          {
            id: 'c01-s2-2',
            description: 'Add a <p> element with an <a> link inside',
            rule: { type: 'selector-exists', selector: 'section p a' },
          },
          {
            id: 'c01-s2-3',
            description: 'Anchor link opens safely with target="_blank"',
            rule: { type: 'selector-attr', selector: 'section p a', attr: 'target', expected: '_blank' },
          },
        ],
        xpReward: 20,
      },
      {
        id: 'c01-s3',
        stepNumber: 3,
        title: 'Accessible Image & Figure Caption',
        instruction:
          'Add a <figure> element containing the provided pet portrait <img> (keep its src or add descriptive alt text) and a <figcaption> describing the companion.',
        hint: 'Every <img> requires non-empty descriptive alt="..." text inside <figure>.',
        focusFile: 'html',
        starterHtml: `<main>
  <h1>Intech Pet Adoption</h1>
  <section>
    <h2>Meet Our Companions</h2>
    <p>Learn about rescued animals and <a href="https://example.org" target="_blank" rel="noopener noreferrer">Browse Gallery</a>.</p>
    <figure>
      <img src="${SAMPLE_PET_SVG}" alt="" />
      <!-- Update alt text above and add figcaption below -->
    </figure>
  </section>
</main>`,
        starterCss: `body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f8fafc; color: #0f172a; }
main { max-width: 680px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 14px; border: 1px solid #e2e8f0; }
figure { margin: 16px 0 0; }
img { max-width: 100%; border-radius: 12px; display: block; }
figcaption { margin-top: 8px; font-size: 14px; color: #475569; }`,
        checks: [
          {
            id: 'c01-s3-1',
            description: 'Render <img> inside a <figure> element',
            rule: { type: 'selector-exists', selector: 'figure img' },
          },
          {
            id: 'c01-s3-2',
            description: 'Provide non-empty alt text on the image',
            rule: { type: 'selector-attr', selector: 'figure img', attr: 'alt', nonEmpty: true },
          },
          {
            id: 'c01-s3-3',
            description: 'Include a descriptive <figcaption>',
            rule: { type: 'selector-text', selector: 'figure figcaption', minLength: 5 },
          },
        ],
        xpReward: 20,
      },
      {
        id: 'c01-s4',
        stepNumber: 4,
        title: 'Structured Unordered & Ordered Lists',
        instruction:
          'Add a second <section> with an <h2> heading "Daily Care Habits", an unordered list (<ul>) of at least 3 favorite activities, and an ordered list (<ol>) of 2 adoption steps.',
        hint: 'Use <ul> with 3 <li> items and <ol> with 2 <li> items inside the new <section>.',
        focusFile: 'html',
        starterHtml: `<main>
  <h1>Intech Pet Adoption</h1>
  <section>
    <h2>Meet Our Companions</h2>
    <p>Friendly companions looking for responsible homes.</p>
  </section>
  <!-- Add second section with ul (3 items) and ol (2 items) -->
  <section>
    <h2>Daily Care Habits</h2>
    
  </section>
</main>`,
        starterCss: `body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f8fafc; color: #0f172a; }
main { max-width: 680px; margin: 0 auto; background: #fff; padding: 24px; border-radius: 14px; border: 1px solid #e2e8f0; }
ul, ol { line-height: 1.7; }`,
        checks: [
          {
            id: 'c01-s4-1',
            description: 'Have at least 2 <section> elements',
            rule: { type: 'selector-exists', selector: 'main section', minCount: 2 },
          },
          {
            id: 'c01-s4-2',
            description: 'Include <ul> with at least 3 <li> items',
            rule: { type: 'selector-exists', selector: 'ul li', minCount: 3 },
          },
          {
            id: 'c01-s4-3',
            description: 'Include <ol> with at least 2 <li> items',
            rule: { type: 'selector-exists', selector: 'ol li', minCount: 2 },
          },
        ],
        xpReward: 25,
      },
      {
        id: 'c01-s5',
        stepNumber: 5,
        title: 'Adoption Form with Fieldset & Submit',
        instruction:
          'Add a <form> containing a <fieldset> with a <legend>, two radio buttons (Indoor / Outdoor), a required text <input>, and a <button type="submit">Submit Inquiry</button>.',
        hint: 'Wrap related radio options inside <fieldset><legend>...</legend>...</fieldset>.',
        focusFile: 'html',
        starterHtml: `<main>
  <h1>Intech Pet Adoption</h1>
  <section>
    <h2>Adoption Inquiry</h2>
    <form action="#submitted">
      <!-- Add fieldset, legend, 2 radio inputs, text input, and submit button -->
      
    </form>
  </section>
</main>`,
        starterCss: `body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f8fafc; color: #0f172a; }
main { max-width: 680px; margin: 0 auto; background: #fff; padding: 24px; border-radius: 14px; border: 1px solid #e2e8f0; }
fieldset { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px; margin-bottom: 12px; }
button { background: #059669; color: #fff; border: 0; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; }`,
        checks: [
          {
            id: 'c01-s5-1',
            description: 'Include a <form> with a <fieldset> and <legend>',
            rule: { type: 'selector-exists', selector: 'form fieldset legend' },
          },
          {
            id: 'c01-s5-2',
            description: 'Add at least 2 radio inputs inside the form',
            rule: { type: 'selector-exists', selector: 'form input[type="radio"]', minCount: 2 },
          },
          {
            id: 'c01-s5-3',
            description: 'Add a required text input and a submit button',
            rule: { type: 'selector-exists', selector: 'form input[required]' },
          },
          {
            id: 'c01-s5-4',
            description: 'Include <button type="submit">',
            rule: { type: 'selector-exists', selector: 'form button[type="submit"]' },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-02',
    number: 2,
    stage: 1,
    stageTitle: 'HTML5, CSS Styling & Forms',
    kind: 'workshop',
    title: 'Basic CSS: Intech Roastery Cafe Menu',
    shortTitle: 'Cafe Menu CSS',
    conceptSummary:
      'Style a clean cafe menu card with centered block margins, flexbox pricing rows, crisp divider lines, and accessible link states.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c02-s1',
        stepNumber: 1,
        title: 'Center the Menu Card Container',
        instruction:
          'In styles.css, give the .menu container width: 85%, max-width: 520px, background-color: #fffbeb, and center it horizontally with margin: 24px auto.',
        hint: 'Add a .menu { ... } selector block in styles.css.',
        focusFile: 'css',
        starterHtml: `<div class="menu">
  <header>
    <h1>Intech Roastery</h1>
    <p class="established">Fresh Brews &amp; Pastries · Est. 2027</p>
  </header>
  <hr class="divider" />
  <main>
    <section>
      <h2>Coffee Classics</h2>
      <article class="item"><p class="flavor">Cappuccino</p><p class="price">₦2,800</p></article>
      <article class="item"><p class="flavor">Iced Latte</p><p class="price">₦3,200</p></article>
    </section>
  </main>
</div>`,
        starterCss: `body {
  background: #1e293b;
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 20px;
}

.menu {
  padding: 24px;
  border-radius: 12px;
  /* Set width, max-width, background-color, and horizontal auto margin */
  
}`,
        checks: [
          {
            id: 'c02-s1-1',
            description: 'Center .menu with margin auto',
            rule: { type: 'css-rule', selectorPattern: '\\.menu', property: 'margin', valuePattern: 'auto' },
          },
          {
            id: 'c02-s1-2',
            description: 'Set .menu max-width to 520px',
            rule: { type: 'css-rule', selectorPattern: '\\.menu', property: 'max-width', valuePattern: '520px' },
          },
          {
            id: 'c02-s1-3',
            description: 'Apply warm light background-color on .menu',
            rule: { type: 'css-rule', selectorPattern: '\\.menu', property: 'background-color', valuePattern: '.+' },
          },
        ],
        xpReward: 20,
      },
      {
        id: 'c02-s2',
        stepNumber: 2,
        title: 'Align Item Name & Price on One Line',
        instruction:
          'Style .item with display: flex and justify-content: space-between so each drink name sits on the left and its price aligns neatly on the right.',
        hint: 'Use .item { display: flex; justify-content: space-between; align-items: center; }.',
        focusFile: 'css',
        starterHtml: `<div class="menu">
  <h1>Intech Roastery</h1>
  <hr class="divider" />
  <section>
    <h2>Coffee Classics</h2>
    <article class="item"><p class="flavor">Cappuccino</p><p class="price">₦2,800</p></article>
    <article class="item"><p class="flavor">Iced Latte</p><p class="price">₦3,200</p></article>
    <article class="item"><p class="flavor">Cold Brew Mocha</p><p class="price">₦3,500</p></article>
  </section>
</div>`,
        starterCss: `body { background: #1e293b; font-family: system-ui, sans-serif; padding: 20px; }
.menu { width: 88%; max-width: 520px; margin: 0 auto; background: #fffbeb; padding: 24px; border-radius: 12px; color: #1c1917; }
h1, h2 { text-align: center; }
.item {
  /* Use flex and space-between */
  
}
.price { font-weight: 700; }`,
        checks: [
          {
            id: 'c02-s2-1',
            description: 'Set .item display to flex',
            rule: { type: 'css-rule', selectorPattern: '\\.item', property: 'display', valuePattern: 'flex' },
          },
          {
            id: 'c02-s2-2',
            description: 'Use justify-content: space-between on .item',
            rule: { type: 'css-rule', selectorPattern: '\\.item', property: 'justify-content', valuePattern: 'space-between' },
          },
        ],
        xpReward: 25,
      },
      {
        id: 'c02-s3',
        stepNumber: 3,
        title: 'Custom Horizontal Divider & Hover Links',
        instruction:
          'Style .divider with height: 3px, background-color: #92400e, border: none, and add a footer a:hover rule changing link color to #059669.',
        hint: 'Target .divider and footer a:hover in styles.css.',
        focusFile: 'css',
        starterHtml: `<div class="menu">
  <h1>Intech Roastery</h1>
  <hr class="divider" />
  <article class="item"><p>Espresso</p><p>₦2,000</p></article>
  <hr class="divider" />
  <footer>
    <p><a href="#order">Visit Campus Cafe</a></p>
  </footer>
</div>`,
        starterCss: `body { background: #0f172a; font-family: system-ui, sans-serif; padding: 24px; }
.menu { max-width: 500px; margin: 0 auto; background: #fffbeb; padding: 24px; border-radius: 12px; color: #1c1917; }
.item { display: flex; justify-content: space-between; }
footer { text-align: center; margin-top: 16px; }
footer a { color: #78350f; }

.divider {
  /* Style divider height, border, and background-color */
  
}

/* Add footer a:hover rule below */
`,
        checks: [
          {
            id: 'c02-s3-1',
            description: 'Style .divider with height: 3px and border: none',
            rule: { type: 'css-rule', selectorPattern: '\\.divider', property: 'height', valuePattern: '3px' },
          },
          {
            id: 'c02-s3-2',
            description: 'Add a background-color on .divider',
            rule: { type: 'css-rule', selectorPattern: '\\.divider', property: 'background-color', valuePattern: '.+' },
          },
          {
            id: 'c02-s3-3',
            description: 'Define an interactive a:hover color rule',
            rule: { type: 'css-rule', selectorPattern: 'a:hover', property: 'color', valuePattern: '.+' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-03',
    number: 3,
    stage: 1,
    stageTitle: 'HTML5, CSS Styling & Forms',
    kind: 'workshop',
    title: 'CSS Color Theory: Gradient Spectrum Markers',
    shortTitle: 'Color Markers CSS',
    conceptSummary:
      'Master RGB, HSL, linear-gradient highlights, translucent RGBA shadows, and CSS display geometry.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c03-s1',
        stepNumber: 1,
        title: 'Marker Shell & Linear Gradients',
        instruction:
          'Give .red, .green, and .blue marker classes linear-gradient backgrounds using RGB or HSL color stops, plus a subtle box-shadow.',
        hint: 'Example: background: linear-gradient(rgb(185, 28, 28), rgb(248, 113, 113), rgb(185, 28, 28));',
        focusFile: 'css',
        starterHtml: `<h1>CSS Color Markers</h1>
<div class="container">
  <div class="marker red"><div class="cap"></div><div class="sleeve"></div></div>
  <div class="marker green"><div class="cap"></div><div class="sleeve"></div></div>
  <div class="marker blue"><div class="cap"></div><div class="sleeve"></div></div>
</div>`,
        starterCss: `body { font-family: system-ui, sans-serif; padding: 24px; background: #ffffff; color: #0f172a; }
h1 { text-align: center; }
.container { padding: 12px 0; }
.marker { width: 220px; height: 28px; margin: 14px auto; display: flex; align-items: center; border-radius: 4px; }
.cap { width: 58px; height: 28px; }
.sleeve { width: 120px; height: 28px; background-color: rgba(255, 255, 255, 0.5); border-left: 10px double rgba(0, 0, 0, 0.7); }

.red {
  /* Add linear-gradient and box-shadow */
  
}
.green {
  /* Add linear-gradient and box-shadow */
  
}
.blue {
  /* Add linear-gradient and box-shadow */
  
}`,
        checks: [
          {
            id: 'c03-s1-1',
            description: 'Apply linear-gradient to .red marker',
            rule: { type: 'css-rule', selectorPattern: '\\.red', property: 'background', valuePattern: 'linear-gradient' },
          },
          {
            id: 'c03-s1-2',
            description: 'Apply linear-gradient to .green marker',
            rule: { type: 'css-rule', selectorPattern: '\\.green', property: 'background', valuePattern: 'linear-gradient' },
          },
          {
            id: 'c03-s1-3',
            description: 'Apply linear-gradient to .blue marker',
            rule: { type: 'css-rule', selectorPattern: '\\.blue', property: 'background', valuePattern: 'linear-gradient' },
          },
          {
            id: 'c03-s1-4',
            description: 'Add box-shadow to at least one marker class',
            rule: { type: 'css-contains', pattern: 'box-shadow\\s*:', isRegex: true },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-04',
    number: 4,
    stage: 1,
    stageTitle: 'HTML5, CSS Styling & Forms',
    kind: 'workshop',
    title: 'HTML Forms & Validation: Cohort Registration',
    shortTitle: 'Registration Form',
    conceptSummary:
      'Build accessible, validated registration forms with <label for>, email/password/number constraints, <select>, <textarea>, and responsive width.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c04-s1',
        stepNumber: 1,
        title: 'Labeled Inputs with Native Validation',
        instruction:
          'Inside the form’s first <fieldset>, connect <label for="full-name">, <label for="email">, and <label for="password"> to matching inputs. Set type="email" required on email and minlength="8" on password.',
        hint: 'Match every label’s "for" attribute exactly with the input’s "id".',
        focusFile: 'html',
        starterHtml: `<main>
  <h1>Intech Cohort Registration</h1>
  <form>
    <fieldset>
      <!-- Add connected labels and validated inputs for full-name, email, and password -->
      
    </fieldset>
    <button type="submit">Register</button>
  </form>
</main>`,
        starterCss: `body { background: #0f172a; color: #f8fafc; font-family: system-ui, sans-serif; padding: 24px; }
main { max-width: 520px; margin: 0 auto; }
fieldset { border: none; border-bottom: 2px solid #334155; padding: 16px 0; }
label { display: block; margin: 10px 0; font-size: 14px; }
input { display: block; width: 100%; margin-top: 6px; min-height: 36px; padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #fff; box-sizing: border-box; }
button { margin-top: 16px; width: 100%; min-height: 44px; background: #10b981; color: #052e16; font-weight: 800; border: none; border-radius: 8px; }`,
        checks: [
          {
            id: 'c04-s1-1',
            description: 'Add text input #full-name',
            rule: { type: 'selector-exists', selector: 'input#full-name' },
          },
          {
            id: 'c04-s1-2',
            description: 'Add required email input #email',
            rule: { type: 'selector-exists', selector: 'input#email[type="email"][required]' },
          },
          {
            id: 'c04-s1-3',
            description: 'Add password input #password with minlength="8"',
            rule: { type: 'selector-attr', selector: 'input#password', attr: 'minlength', expected: '8' },
          },
          {
            id: 'c04-s1-4',
            description: 'Associate a <label for="email"> with the email input',
            rule: { type: 'selector-exists', selector: 'label[for="email"]' },
          },
        ],
        xpReward: 25,
      },
      {
        id: 'c04-s2',
        stepNumber: 2,
        title: 'Select Dropdown, Bio Textarea & Terms Check',
        instruction:
          'Add a track <select id="track"> with at least 3 <option> elements, a <textarea id="bio">, and a required terms checkbox inside a second <fieldset>.',
        hint: 'Give the checkbox type="checkbox" and required attribute.',
        focusFile: 'html',
        starterHtml: `<form>
  <fieldset>
    <label for="track">Preferred Track
      <!-- Add select#track with 3 options -->
      
    </label>
    <label for="bio">Your Learning Goal
      <!-- Add textarea#bio -->
      
    </label>
  </fieldset>
  <label for="terms">
    <!-- Add required checkbox#terms -->
    I accept the Academy Code of Conduct
  </label>
  <button type="submit">Complete Sign Up</button>
</form>`,
        starterCss: `body { background: #0f172a; color: #f8fafc; font-family: system-ui, sans-serif; padding: 24px; }
form { max-width: 520px; margin: 0 auto; }
fieldset { border: none; padding: 0; margin-bottom: 14px; }
label { display: block; margin-bottom: 12px; }
select, textarea { width: 100%; margin-top: 6px; padding: 8px; border-radius: 6px; background: #1e293b; color: #fff; border: 1px solid #475569; box-sizing: border-box; }
button { width: 100%; padding: 12px; border-radius: 8px; background: #10b981; color: #052e16; font-weight: 800; border: 0; }`,
        checks: [
          {
            id: 'c04-s2-1',
            description: 'Create <select id="track"> with at least 3 <option> items',
            rule: { type: 'selector-exists', selector: 'select#track option', minCount: 3 },
          },
          {
            id: 'c04-s2-2',
            description: 'Add <textarea id="bio">',
            rule: { type: 'selector-exists', selector: 'textarea#bio' },
          },
          {
            id: 'c04-s2-3',
            description: 'Add required checkbox #terms',
            rule: { type: 'selector-exists', selector: 'input#terms[type="checkbox"][required]' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-05',
    number: 5,
    stage: 1,
    stageTitle: 'HTML5, CSS Styling & Forms',
    kind: 'certification-project',
    title: 'Certification Project I: Tech Career Survey Form',
    shortTitle: 'Project I · Survey Form',
    conceptSummary:
      'Build a complete, responsive Survey Form project from scratch passing all 7 automated user stories.',
    estimatedMinutes: 45,
    steps: [
      {
        id: 'c05-p1',
        stepNumber: 1,
        title: 'Build All 7 Survey Form Requirements',
        instruction:
          'Complete the responsive Tech Career Survey Form using semantic HTML and modern CSS. Every element ID (#title, #description, #survey-form, #name, #email, #number, #dropdown, #submit) plus radio & checkbox groups will be tested.',
        hint: 'Add #number with min and max attributes, 2+ radio buttons sharing the same name, 2+ checkboxes with value attributes, a <textarea>, and #submit.',
        focusFile: 'html',
        starterHtml: `<main class="page">
  <header>
    <h1 id="title">Intech Student Experience Survey</h1>
    <p id="description">Help our curriculum team improve live classes and hands-on workshops.</p>
  </header>

  <form id="survey-form">
    <label id="name-label" for="name">Full Name</label>
    <input id="name" type="text" placeholder="Enter your name" required />

    <label id="email-label" for="email">Email Address</label>
    <input id="email" type="email" placeholder="you@example.com" required />

    <label id="number-label" for="number">Weekly Study Hours</label>
    <input id="number" type="number" min="1" max="80" placeholder="10" />

    <label for="dropdown">Current Track</label>
    <select id="dropdown">
      <option value="office">Computer &amp; MS-Office</option>
      <option value="rwd">Responsive Web Design</option>
      <option value="ai">Practical AI &amp; Video</option>
    </select>

    <!-- Add radio buttons (same name), checkboxes (2+), textarea, and button#submit -->
    
  </form>
</main>`,
        starterCss: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 24px;
  background: linear-gradient(135deg, #064e3b, #0f172a);
  color: #f8fafc;
}
.page {
  max-width: 640px;
  margin: 0 auto;
}
header {
  text-align: center;
  margin-bottom: 20px;
}
#survey-form {
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
input, select, textarea {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #1e293b;
  color: #f8fafc;
}
#submit {
  margin-top: 8px;
  min-height: 44px;
  border-radius: 8px;
  border: 0;
  background: #10b981;
  color: #022c22;
  font-weight: 800;
  cursor: pointer;
}`,
        checks: [
          {
            id: 'c05-1',
            description: 'Include <h1 id="title"> and <p id="description">',
            rule: { type: 'selector-text', selector: 'h1#title', minLength: 5 },
          },
          {
            id: 'c05-2',
            description: 'Include <form id="survey-form">',
            rule: { type: 'selector-exists', selector: 'form#survey-form' },
          },
          {
            id: 'c05-3',
            description: 'Require #name (text) and #email (type="email")',
            rule: { type: 'selector-exists', selector: '#survey-form input#email[type="email"][required]' },
          },
          {
            id: 'c05-4',
            description: 'Include #number with type="number", min, and max',
            rule: { type: 'selector-attr', selector: 'input#number[type="number"]', attr: 'max', nonEmpty: true },
          },
          {
            id: 'c05-5',
            description: 'Include <select id="dropdown"> with options',
            rule: { type: 'selector-exists', selector: 'select#dropdown option', minCount: 2 },
          },
          {
            id: 'c05-6',
            description: 'Add at least 2 radio buttons and 2 checkboxes',
            rule: { type: 'selector-exists', selector: '#survey-form input[type="checkbox"]', minCount: 2 },
          },
          {
            id: 'c05-7',
            description: 'Add a <textarea> and submit button #submit',
            rule: { type: 'selector-exists', selector: '#survey-form #submit' },
          },
        ],
        xpReward: 75,
      },
    ],
  },
  {
    id: 'rwd-class-06',
    number: 6,
    stage: 2,
    stageTitle: 'Box Model, Flexbox, Typography & Accessibility',
    kind: 'workshop',
    title: 'CSS Box Model: Abstract Gallery Canvas',
    shortTitle: 'Box Model Canvas',
    conceptSummary:
      'Control padding, solid frames, overflow clipping, border-radius geometry, and Gaussian blur filters in a layered CSS canvas.',
    estimatedMinutes: 15,
    steps: [
      {
        id: 'c06-s1',
        stepNumber: 1,
        title: 'Frame, Canvas & Blurred Color Layers',
        instruction:
          'Give .frame a solid border: 36px solid #0f172a and padding: 36px. Set .canvas to overflow: hidden with filter: blur(2px), and give .one/.two/.three distinct background colors and border-radius values.',
        hint: 'Use overflow: hidden on .canvas so margins inside do not collapse.',
        focusFile: 'css',
        starterHtml: `<div class="frame">
  <div class="canvas">
    <div class="one"></div>
    <div class="two"></div>
    <div class="three"></div>
  </div>
</div>`,
        starterCss: `.frame {
  width: 340px;
  margin: 24px auto;
  /* Add border and padding */
  
}
.canvas {
  width: 340px;
  height: 400px;
  background-color: #451a03;
  /* Add overflow: hidden and filter: blur(2px) */
  
}
.one {
  width: 280px;
  height: 110px;
  margin: 18px auto;
  /* Add background-color and border-radius */
  
}
.two {
  width: 300px;
  height: 120px;
  margin: 0 auto 18px;
  background-color: #9a3412;
  border-radius: 10px 24px;
}
.three {
  width: 290px;
  height: 110px;
  margin: auto;
  background-color: #991b1b;
  border-radius: 28px 18px 40px 12px;
}`,
        checks: [
          {
            id: 'c06-s1-1',
            description: 'Style .frame with a solid border and padding',
            rule: { type: 'css-rule', selectorPattern: '\\.frame', property: 'padding', valuePattern: 'px' },
          },
          {
            id: 'c06-s1-2',
            description: 'Set .canvas overflow to hidden',
            rule: { type: 'css-rule', selectorPattern: '\\.canvas', property: 'overflow', valuePattern: 'hidden' },
          },
          {
            id: 'c06-s1-3',
            description: 'Apply filter blur on .canvas',
            rule: { type: 'css-rule', selectorPattern: '\\.canvas', property: 'filter', valuePattern: 'blur' },
          },
          {
            id: 'c06-s1-4',
            description: 'Give .one a background-color and border-radius',
            rule: { type: 'css-rule', selectorPattern: '\\.one', property: 'border-radius', valuePattern: '.+' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-07',
    number: 7,
    stage: 2,
    stageTitle: 'Box Model, Flexbox, Typography & Accessibility',
    kind: 'workshop',
    title: 'CSS Flexbox: Responsive Photo Showcase',
    shortTitle: 'Flexbox Photo Gallery',
    conceptSummary:
      'Build a wrapping CSS Flexbox gallery with uniform image cropping using object-fit: cover and gap spacing.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c07-s1',
        stepNumber: 1,
        title: 'Flex Wrap Grid & Image Cropping',
        instruction:
          'Turn .gallery into a wrapping Flexbox container (display: flex; flex-wrap: wrap; justify-content: center; gap: 16px) and set .gallery img to object-fit: cover with box-sizing: border-box.',
        hint: 'Add display: flex and flex-wrap: wrap inside .gallery.',
        focusFile: 'css',
        starterHtml: `<header class="header">
  <h1>CSS Flexbox Photo Gallery</h1>
</header>
<div class="gallery">
  <img src="${SAMPLE_GALLERY_SVG}" alt="Green landscape peak" />
  <img src="${SAMPLE_GALLERY_SVG}" alt="Evening ridge horizon" />
  <img src="${SAMPLE_GALLERY_SVG}" alt="Coastal gradient view" />
  <img src="${SAMPLE_GALLERY_SVG}" alt="Sunset valley hills" />
</div>`,
        starterCss: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; }
.header { text-align: center; padding: 24px; background: #0f172a; color: #ffffff; border-bottom: 4px solid #10b981; }
.gallery {
  max-width: 960px;
  margin: 0 auto;
  padding: 20px;
  /* Add display: flex, flex-wrap: wrap, justify-content: center, and gap */
  
}
.gallery img {
  width: 100%;
  max-width: 280px;
  height: 210px;
  border-radius: 10px;
  /* Add object-fit: cover */
  
}`,
        checks: [
          {
            id: 'c07-s1-1',
            description: 'Apply display: flex on .gallery',
            rule: { type: 'css-rule', selectorPattern: '\\.gallery', property: 'display', valuePattern: 'flex' },
          },
          {
            id: 'c07-s1-2',
            description: 'Enable wrapping with flex-wrap: wrap',
            rule: { type: 'css-rule', selectorPattern: '\\.gallery', property: 'flex-wrap', valuePattern: 'wrap' },
          },
          {
            id: 'c07-s1-3',
            description: 'Add gap spacing inside .gallery',
            rule: { type: 'css-rule', selectorPattern: '\\.gallery', property: 'gap', valuePattern: '.+' },
          },
          {
            id: 'c07-s1-4',
            description: 'Crop images cleanly with object-fit: cover',
            rule: { type: 'css-rule', selectorPattern: '\\.gallery img', property: 'object-fit', valuePattern: 'cover' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-08',
    number: 8,
    stage: 2,
    stageTitle: 'Box Model, Flexbox, Typography & Accessibility',
    kind: 'workshop',
    title: 'CSS Typography: Nutrition & Specs Label',
    shortTitle: 'Typography Label',
    conceptSummary:
      'Construct razor-sharp editorial hierarchy using font weights, tracking, flex justify-between rows, and weighted horizontal rules.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c08-s1',
        stepNumber: 1,
        title: 'Crisp Borders, Bold Metrics & Weighted Rules',
        instruction:
          'Give .label a 2px solid #0f172a border and max-width: 300px. Set .large divider height to 10px, .bold font-weight to 800, and justify .daily-value p lines cleanly with Flexbox.',
        hint: 'Use display: flex; justify-content: space-between; on .daily-value p.',
        focusFile: 'css',
        starterHtml: `<div class="label">
  <header>
    <h1 class="bold">Nutrition Facts</h1>
    <div class="divider"></div>
    <p>8 servings per container</p>
    <p class="bold">Serving size <span>2/3 cup (55g)</span></p>
  </header>
  <div class="divider large"></div>
  <div class="daily-value">
    <p><span><span class="bold">Total Fat</span> 8g</span><span class="bold">10%</span></p>
    <div class="divider"></div>
    <p><span><span class="bold">Total Carbohydrate</span> 37g</span><span class="bold">13%</span></p>
  </div>
</div>`,
        starterCss: `* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
.label {
  background: #ffffff;
  padding: 14px;
  margin: 0 auto;
  /* Add 2px solid border and max-width: 300px */
  
}
.divider { border-bottom: 1px solid #94a3b8; margin: 6px 0; }
.large {
  background-color: #0f172a;
  border: 0;
  /* Set height: 10px */
  
}
.bold {
  /* Set font-weight: 800 */
  
}
.daily-value p, header > p.bold {
  margin: 4px 0;
  /* Align left & right spans via flex space-between */
  
}`,
        checks: [
          {
            id: 'c08-s1-1',
            description: 'Add 2px solid border on .label',
            rule: { type: 'css-rule', selectorPattern: '\\.label', property: 'border', valuePattern: '2px solid' },
          },
          {
            id: 'c08-s1-2',
            description: 'Set .large divider height to 10px',
            rule: { type: 'css-rule', selectorPattern: '\\.large', property: 'height', valuePattern: '10px' },
          },
          {
            id: 'c08-s1-3',
            description: 'Set .bold font-weight to 800',
            rule: { type: 'css-rule', selectorPattern: '\\.bold', property: 'font-weight', valuePattern: '800' },
          },
          {
            id: 'c08-s1-4',
            description: 'Use flex space-between on .daily-value p',
            rule: { type: 'css-rule', selectorPattern: '\\.daily-value p', property: 'justify-content', valuePattern: 'space-between' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-09',
    number: 9,
    stage: 2,
    stageTitle: 'Box Model, Flexbox, Typography & Accessibility',
    kind: 'workshop',
    title: 'Web Accessibility (WCAG): Knowledge Quiz',
    shortTitle: 'Accessibility Quiz',
    conceptSummary:
      'Apply ARIA regions, aria-labelledby, .sr-only visually hidden helper classes, accesskey/nav links, and smooth keyboard navigation.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c09-s1',
        stepNumber: 1,
        title: 'Landmarks, ARIA Labels & Screen-Reader Utility',
        instruction:
          'Add role="region" and aria-labelledby="info-heading" on the student info <section>. In styles.css, complete the .sr-only utility class (position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0)).',
        hint: 'Screen-reader text must remain accessible to assistive tech without using display: none.',
        focusFile: 'html',
        starterHtml: `<header>
  <h1>HTML &amp; CSS Quiz</h1>
  <nav>
    <ul>
      <li><a href="#student-info">Info</a></li>
      <li><a href="#html-questions">HTML</a></li>
    </ul>
  </nav>
</header>
<main>
  <form>
    <section id="student-info">
      <!-- Add role="region" and aria-labelledby="info-heading" on the section above -->
      <h2 id="info-heading">Student Info</h2>
      <label for="student-name">Name <span class="sr-only">(required)</span></label>
      <input id="student-name" type="text" required />
    </section>
  </form>
</main>`,
        starterCss: `@media (prefers-reduced-motion: no-preference) {
  * { scroll-behavior: smooth; }
}
body { margin: 0; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
header { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: #0f172a; color: #fff; }
nav ul { display: flex; list-style: none; gap: 16px; margin: 0; padding: 0; }
nav a { color: #34d399; text-decoration: none; font-weight: 700; }
main { max-width: 600px; margin: 24px auto; padding: 0 16px; }
.sr-only {
  /* Hide visually while keeping screen reader access */
  
}`,
        checks: [
          {
            id: 'c09-s1-1',
            description: 'Add role="region" on #student-info',
            rule: { type: 'selector-attr', selector: 'section#student-info', attr: 'role', expected: 'region' },
          },
          {
            id: 'c09-s1-2',
            description: 'Set aria-labelledby="info-heading" on #student-info',
            rule: { type: 'selector-attr', selector: 'section#student-info', attr: 'aria-labelledby', expected: 'info-heading' },
          },
          {
            id: 'c09-s1-3',
            description: 'Implement .sr-only with position: absolute and overflow: hidden',
            rule: { type: 'css-rule', selectorPattern: '\\.sr-only', property: 'position', valuePattern: 'absolute' },
          },
          {
            id: 'c09-s1-4',
            description: 'Set .sr-only width: 1px and height: 1px',
            rule: { type: 'css-rule', selectorPattern: '\\.sr-only', property: 'overflow', valuePattern: 'hidden' },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-10',
    number: 10,
    stage: 2,
    stageTitle: 'Box Model, Flexbox, Typography & Accessibility',
    kind: 'certification-project',
    title: 'Certification Project II: Pioneer Tribute Page',
    shortTitle: 'Project II · Tribute Page',
    conceptSummary:
      'Create a responsive biographical Tribute Page passing all 6 layout, image scaling, and semantic landmark checks.',
    estimatedMinutes: 40,
    steps: [
      {
        id: 'c10-p1',
        stepNumber: 1,
        title: 'Complete All 6 Tribute Page Requirements',
        instruction:
          'Complete the responsive Tribute Page with #main, #title, #img-div containing a centered responsive #image (max-width: 100%; height: auto; display: block), #img-caption, #tribute-info, and external #tribute-link.',
        hint: 'Add #img-caption, #tribute-info, and <a id="tribute-link" href="https://..." target="_blank"> inside #main.',
        focusFile: 'html',
        starterHtml: `<main id="main">
  <h1 id="title">Ada Lovelace — First Computer Programmer</h1>
  <p class="subtitle">Pioneer of algorithmic thinking and analytical computation</p>

  <figure id="img-div">
    <img id="image" src="${SAMPLE_GALLERY_SVG}" alt="Illustrated portrait emblem honoring Ada Lovelace" />
    <!-- Add #img-caption below -->
    
  </figure>

  <!-- Add #tribute-info section and external #tribute-link below -->
  
</main>`,
        starterCss: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 20px;
  background: #f1f5f9;
  color: #0f172a;
}
#main {
  max-width: 760px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 14px;
  padding: 28px;
  border: 1px solid #cbd5e1;
}
#title, .subtitle {
  text-align: center;
}
#img-div {
  background: #f8fafc;
  padding: 16px;
  border-radius: 12px;
  margin: 20px 0;
}
#image {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
  border-radius: 8px;
}
#img-caption {
  text-align: center;
  font-size: 14px;
  color: #475569;
  margin-top: 10px;
}`,
        checks: [
          {
            id: 'c10-1',
            description: 'Include <main id="main"> with <h1 id="title">',
            rule: { type: 'selector-text', selector: '#main #title', minLength: 5 },
          },
          {
            id: 'c10-2',
            description: 'Place <img id="image"> inside #img-div',
            rule: { type: 'selector-exists', selector: '#img-div img#image' },
          },
          {
            id: 'c10-3',
            description: 'Add non-empty #img-caption inside #img-div',
            rule: { type: 'selector-text', selector: '#img-div #img-caption', minLength: 6 },
          },
          {
            id: 'c10-4',
            description: 'Style #image with max-width: 100% and display: block',
            rule: { type: 'css-rule', selectorPattern: '#image', property: 'max-width', valuePattern: '100%' },
          },
          {
            id: 'c10-5',
            description: 'Include biographical timeline content in #tribute-info',
            rule: { type: 'selector-text', selector: '#tribute-info', minLength: 20 },
          },
          {
            id: 'c10-6',
            description: 'Include external #tribute-link with target="_blank"',
            rule: { type: 'selector-attr', selector: 'a#tribute-link', attr: 'target', expected: '_blank' },
          },
        ],
        xpReward: 75,
      },
    ],
  },
];
