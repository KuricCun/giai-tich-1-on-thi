import React, { useMemo } from 'react';
import katex from 'katex';

const KATEX_CACHE = new Map<string, string>();
const MAX_KATEX_CACHE_SIZE = 8000;

function renderKatexCached(latex: string, display: boolean): string {
  const key = `${display ? 'D' : 'I'}:${latex}`;
  const cached = KATEX_CACHE.get(key);
  if (cached !== undefined) return cached;

  let html: string;
  try {
    html = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  } catch {
    html = latex;
  }

  if (KATEX_CACHE.size >= MAX_KATEX_CACHE_SIZE) {
    KATEX_CACHE.clear();
  }
  KATEX_CACHE.set(key, html);
  return html;
}

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = React.memo(
  ({ latex, display = false, className = '' }) => {
    const html = useMemo(() => renderKatexCached(latex, display), [latex, display]);

    if (display) {
      return (
        <div
          className={`overflow-x-auto py-1 ${className}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }
);

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders text with inline LaTeX ($...$), display LaTeX ($$...$$), and **bold** spans.
 */
export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const tokens = useMemo(() => {
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g;
    const parts = text.split(regex);
    return parts.filter((p) => p.length > 0);
  }, [text]);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('$$') && token.endsWith('$$')) {
          return <MathBlock key={idx} latex={token.slice(2, -2)} display />;
        }
        if (token.startsWith('$') && token.endsWith('$')) {
          return <MathBlock key={idx} latex={token.slice(1, -1)} />;
        }
        if (token.startsWith('**') && token.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
              {token.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
});
