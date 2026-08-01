import * as React from 'react';
import { highlightMatches } from '@/lib/search';

interface HighlightedTextProps {
  text: string;
  query: string;
  className?: string;
}

export function HighlightedText({ text, query, className }: HighlightedTextProps) {
  if (!query.trim() || !text) {
    return <span className={className}>{text}</span>;
  }

  const segments = highlightMatches(text, query);

  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.highlighted ? (
          <mark
            key={index}
            className="bg-accent/25 text-accent font-semibold px-1 py-0.5 rounded transition-colors"
          >
            {segment.text}
          </mark>
        ) : (
          <React.Fragment key={index}>{segment.text}</React.Fragment>
        )
      )}
    </span>
  );
}
