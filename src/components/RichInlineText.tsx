import React from 'react';

interface RichInlineTextProps {
  text: string;
  inheritBoldColor?: boolean;
  codeClassName?: string;
}

const INLINE_TOKEN_RE =
  /(`[^`]+`|\*\*[^*]+?\*\*|(?:(?<=^|[\s(\["']))\*[^\s*](?:[^*]*?[^\s*])?\*(?=$|[\s.,;:!?)\]"']))/g;

export function stripInlineMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+?)\*\*/g, '$1')
    .replace(/(^|[\s(\["'])\*([^\s*](?:[^*]*?[^\s*])?)\*(?=$|[\s.,;:!?)\]"'])/g, '$1$2');
}

export function RichInlineText({
  text,
  inheritBoldColor = false,
  codeClassName,
}: RichInlineTextProps) {
  if (!text) return null;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let keyCounter = 0;

  INLINE_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = INLINE_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      nodes.push(
        <code
          key={`code-${keyCounter++}`}
          className={
            codeClassName ??
            'px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 font-mono text-[0.88em] font-semibold text-emerald-700 dark:text-emerald-300'
          }
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      nodes.push(
        <strong
          key={`bold-${keyCounter++}`}
          className={
            inheritBoldColor
              ? 'font-extrabold'
              : 'font-extrabold text-slate-950 dark:text-white'
          }
        >
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length >= 2) {
      nodes.push(
        <em key={`em-${keyCounter++}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
