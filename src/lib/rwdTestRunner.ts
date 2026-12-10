import type { RwdTestCheck, RwdTestResult } from '../types/rwdLab';

/**
 * Strips potentially unsafe script execution vectors from student HTML/CSS
 * before rendering inside the live preview iframe (`sandbox="allow-same-origin"`).
 * Only HTML5 and CSS3 are required for Responsive Web Design challenges.
 */
export function sanitizePreviewMarkup(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/href\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, 'href="#"')
    .replace(/src\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, 'src=""');
}

export function sanitizePreviewCss(css: string): string {
  return css
    .replace(/<\/style/gi, '')
    .replace(/expression\s*\(/gi, '/* blocked */(')
    .replace(/url\s*\(\s*(['"]?)\s*javascript:/gi, 'url($1#');
}

export function buildPreviewSrcDoc(html: string, css: string): string {
  const safeHtml = sanitizePreviewMarkup(html);
  const safeCss = sanitizePreviewCss(css);

  // If the student wrote a full HTML document with <body>, extract body or inject styles cleanly
  const hasStyleTag = /<style[\s>]/i.test(safeHtml);
  const hasHtmlWrapper = /<html[\s>]/i.test(safeHtml);

  if (hasHtmlWrapper) {
    if (/<\/head>/i.test(safeHtml)) {
      return safeHtml.replace(/<\/head>/i, `<style>${safeCss}</style></head>`);
    }
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${safeCss}</style></head><body>${safeHtml}</body></html>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${hasStyleTag ? '' : `<style>${safeCss}</style>`}
    ${hasStyleTag ? `<style>${safeCss}</style>` : ''}
  </head>
  <body>
${safeHtml}
  </body>
</html>`;
}

function stripCssComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

interface ParsedCssBlock {
  selector: string;
  declarations: string;
}

function extractTopLevelCssBlocks(css: string): ParsedCssBlock[] {
  const clean = stripCssComments(css);
  const blocks: ParsedCssBlock[] = [];
  let i = 0;

  while (i < clean.length) {
    const openIdx = clean.indexOf('{', i);
    if (openIdx === -1) break;
    const header = clean.slice(i, openIdx).trim();

    let depth = 1;
    let j = openIdx + 1;
    while (j < clean.length && depth > 0) {
      if (clean[j] === '{') depth += 1;
      else if (clean[j] === '}') depth -= 1;
      j += 1;
    }

    const body = clean.slice(openIdx + 1, j - 1);
    if (header.startsWith('@media') || header.startsWith('@keyframes')) {
      // Also push inner rules for @media so selectors inside media queries can match if needed
      blocks.push({ selector: header, declarations: body });
    } else {
      blocks.push({ selector: header, declarations: body });
    }
    i = j;
  }

  return blocks;
}

function hasCssPropertyValue(
  declarations: string,
  property: string,
  valuePattern: string
): boolean {
  const altPattern = property
    .split('|')
    .map((p) => escapeRegExp(p.trim()))
    .join('|');
  const propRegex = new RegExp(
    `(?:^|;)\\s*(?:${altPattern})\\s*:\\s*([^;]+)`,
    'gi'
  );
  let match: RegExpExecArray | null;
  const valRegex = new RegExp(valuePattern, 'i');
  while ((match = propRegex.exec(declarations)) !== null) {
    if (valRegex.test(match[1].trim())) {
      return true;
    }
  }
  return false;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function runRwdChecks(
  html: string,
  css: string,
  checks: RwdTestCheck[],
  iframeDoc?: Document | null
): RwdTestResult[] {
  const safeHtml = sanitizePreviewMarkup(html);
  const safeCss = sanitizePreviewCss(css);
  const parser = new DOMParser();
  const parsedDoc = parser.parseFromString(buildPreviewSrcDoc(safeHtml, safeCss), 'text/html');
  const cssBlocks = extractTopLevelCssBlocks(safeCss);
  const cleanCss = stripCssComments(safeCss);

  return checks.map((check) => {
    const { rule } = check;
    try {
      switch (rule.type) {
        case 'selector-exists': {
          const matches = parsedDoc.querySelectorAll(rule.selector);
          const min = rule.minCount ?? 1;
          const passed = matches.length >= min;
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed
              ? undefined
              : `Expected at least ${min} match(es) for "${rule.selector}", found ${matches.length}.`,
          };
        }

        case 'selector-text': {
          const el = parsedDoc.querySelector(rule.selector);
          const text = (el?.textContent ?? '').trim();
          const minLen = rule.minLength ?? 1;
          const lengthOk = text.length >= minLen;
          const containsOk = rule.contains
            ? text.toLowerCase().includes(rule.contains.toLowerCase())
            : true;
          const passed = Boolean(el) && lengthOk && containsOk;
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed
              ? undefined
              : !el
              ? `Element "${rule.selector}" was not found.`
              : !lengthOk
              ? `Element "${rule.selector}" needs descriptive text (at least ${minLen} character${minLen > 1 ? 's' : ''}).`
              : `Expected "${rule.selector}" text to include "${rule.contains}".`,
          };
        }

        case 'selector-attr': {
          const el = parsedDoc.querySelector(rule.selector);
          if (!el) {
            return {
              checkId: check.id,
              description: check.description,
              passed: false,
              reason: `Element "${rule.selector}" was not found.`,
            };
          }
          const rawAttr = el.getAttribute(rule.attr);
          if (rawAttr === null) {
            return {
              checkId: check.id,
              description: check.description,
              passed: false,
              reason: `Missing attribute "${rule.attr}" on "${rule.selector}".`,
            };
          }
          if (rule.nonEmpty && rawAttr.trim().length === 0) {
            return {
              checkId: check.id,
              description: check.description,
              passed: false,
              reason: `Attribute "${rule.attr}" on "${rule.selector}" cannot be empty.`,
            };
          }
          if (rule.expected !== undefined) {
            const matches =
              rawAttr.trim().toLowerCase() === rule.expected.trim().toLowerCase() ||
              new RegExp(rule.expected, 'i').test(rawAttr);
            return {
              checkId: check.id,
              description: check.description,
              passed: matches,
              reason: matches
                ? undefined
                : `Expected ${rule.attr} on "${rule.selector}" to match "${rule.expected}".`,
            };
          }
          return {
            checkId: check.id,
            description: check.description,
            passed: true,
          };
        }

        case 'html-contains': {
          const re = rule.isRegex
            ? new RegExp(rule.pattern, 'is')
            : new RegExp(escapeRegExp(rule.pattern), 'i');
          const passed = re.test(safeHtml);
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed ? undefined : `HTML markup did not include expected pattern.`,
          };
        }

        case 'css-rule': {
          const selRe = new RegExp(rule.selectorPattern, 'i');
          const matchingBlocks = cssBlocks.filter((b) => selRe.test(b.selector));
          const passed = matchingBlocks.some((b) =>
            hasCssPropertyValue(b.declarations, rule.property, rule.valuePattern)
          );
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed
              ? undefined
              : `Check CSS rule matching "${rule.selectorPattern}" for ${rule.property}.`,
          };
        }

        case 'css-contains': {
          const re = rule.isRegex
            ? new RegExp(rule.pattern, 'is')
            : new RegExp(escapeRegExp(rule.pattern), 'i');
          const passed = re.test(cleanCss);
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed ? undefined : `Expected CSS declaration was not found in styles.css.`,
          };
        }

        case 'css-media-rule': {
          const mediaRe = new RegExp(rule.mediaQueryPattern, 'i');
          const bodyRe = new RegExp(rule.bodyPattern, 'is');
          const mediaBlocks = cssBlocks.filter((b) =>
            b.selector.toLowerCase().startsWith('@media') && mediaRe.test(b.selector)
          );
          const passed = mediaBlocks.some((b) => bodyRe.test(b.declarations));
          return {
            checkId: check.id,
            description: check.description,
            passed,
            reason: passed
              ? undefined
              : `Add an @media query matching "${rule.mediaQueryPattern}" with the required responsive rule.`,
          };
        }

        case 'computed-style': {
          const targetDoc = iframeDoc ?? parsedDoc;
          const targetEl = targetDoc.querySelector(rule.selector);
          if (!targetEl) {
            return {
              checkId: check.id,
              description: check.description,
              passed: false,
              reason: `Element "${rule.selector}" was not found.`,
            };
          }
          const win = targetDoc.defaultView;
          if (win) {
            const val = win.getComputedStyle(targetEl).getPropertyValue(rule.property).trim().toLowerCase();
            const passed = rule.expectedValues.some((exp) => val.includes(exp.toLowerCase()));
            if (passed) {
              return { checkId: check.id, description: check.description, passed: true };
            }
          }
          // Fallback to css declaration scan if offscreen iframe view isn't attached
          const fallbackPassed = cssBlocks.some((b) =>
            rule.expectedValues.some((exp) =>
              hasCssPropertyValue(b.declarations, rule.property, escapeRegExp(exp))
            )
          );
          return {
            checkId: check.id,
            description: check.description,
            passed: fallbackPassed,
            reason: fallbackPassed
              ? undefined
              : `Expected computed ${rule.property} on "${rule.selector}" to match ${rule.expectedValues.join(' or ')}.`,
          };
        }

        default:
          return {
            checkId: check.id,
            description: check.description,
            passed: false,
          };
      }
    } catch {
      return {
        checkId: check.id,
        description: check.description,
        passed: false,
        reason: 'Could not evaluate rule — check for unclosed brackets or invalid syntax.',
      };
    }
  });
}
