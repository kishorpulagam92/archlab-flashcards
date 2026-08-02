"use client";

import * as React from "react";
import { Terminal, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { CodeSnippet } from "@/types";

interface SyntaxCardProps {
  syntax?: CodeSnippet;
}

export function SyntaxCard({ syntax }: SyntaxCardProps) {
  const [copied, setCopied] = React.useState(false);

  if (!syntax || !syntax.code) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(syntax.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="syntax" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="syntax-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="syntax-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Terminal className="w-5 h-5 text-accent" />
          <span>Production Syntax &amp; Commands</span>
        </h2>
        <span className="text-xs font-mono text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-full font-semibold">
          {syntax.language || "SQL / SPARK"}
        </span>
      </div>

      <Card className="bg-surface-0 border-border overflow-hidden shadow-lg">
        <div className="flex items-center justify-between px-4 py-2.5 bg-surface-2/80 border-b border-border text-xs font-mono text-muted-foreground">
          <span className="font-bold text-foreground">{syntax.filename || `${syntax.language || 'code'}_example.${syntax.language === 'python' ? 'py' : syntax.language === 'sql' ? 'sql' : 'sh'}`}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-1 hover:bg-surface-2 text-foreground transition-colors border border-border"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-beginner" />
                <span className="text-beginner font-sans">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="font-sans">Copy Code</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 md:p-6 overflow-x-auto bg-surface-0">
          <pre className="font-mono text-sm leading-relaxed text-accent/90">
            <code>{syntax.code}</code>
          </pre>
        </div>

        {syntax.explanation && (
          <div className="p-4 bg-surface-1/60 border-t border-border/80 text-xs md:text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Syntax Breakdown: </span>
            {syntax.explanation}
          </div>
        )}
      </Card>
    </section>
  );
}
