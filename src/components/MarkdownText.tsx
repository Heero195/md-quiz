"use client";

import React from "react";

interface MarkdownTextProps {
  text: string;
  className?: string;
}

function renderInline(line: string): React.ReactNode[] {
  const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.88em] text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Lightweight renderer for question and option text supporting fenced code blocks,
 * inline code (`...`), and bold (**...**) without external markdown dependencies.
 */
export function MarkdownText({ text, className = "" }: MarkdownTextProps) {
  const segments = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className={`space-y-2 ${className}`}>
      {segments.map((seg, segIdx) => {
        if (seg.startsWith("```") && seg.endsWith("```")) {
          const inner = seg.slice(3, -3);
          const firstNewline = inner.indexOf("\n");
          const codeBody =
            firstNewline !== -1 ? inner.slice(firstNewline + 1) : inner;
          return (
            <pre
              key={segIdx}
              className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-950 p-3 font-mono text-xs text-neutral-100 dark:border-neutral-800"
            >
              <code>{codeBody.trimEnd()}</code>
            </pre>
          );
        }

        const lines = seg.split("\n").filter((l, i, arr) => {
          if (l.trim() !== "") return true;
          return i > 0 && i < arr.length - 1;
        });

        return lines.map((line, lineIdx) => (
          <p key={`${segIdx}-${lineIdx}`} className="leading-relaxed">
            {renderInline(line)}
          </p>
        ));
      })}
    </div>
  );
}
