'use client';

import * as React from 'react';
import { Terminal, Copy, Check, Table, ListOrdered, FileCode } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { CodeSnippet } from '@/types';
import { cn } from '@/lib/utils';

// Basic SQL keyword highlighter helper
function highlightSql(line: string) {
  const keywords = [
    'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'JOIN', 'INNER JOIN',
    'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN', 'ON', 'WITH', 'AS', 'AND', 'OR',
    'NOT', 'IN', 'EXISTS', 'OVER', 'PARTITION BY', 'ROWS', 'RANGE', 'BETWEEN',
    'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'UNION', 'ALL', 'LIMIT', 'OFFSET',
    'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'VIEW', 'DROP',
    'COALESCE', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROW_NUMBER', 'RANK', 'DENSE_RANK',
  ];

  let formatted = line;

  // Highlight comments
  if (formatted.trim().startsWith('--')) {
    return <span className="text-muted-foreground/70 italic">{line}</span>;
  }

  // Split and format keywords vs identifiers vs numbers/strings
  const parts: React.ReactNode[] = [];
  const tokens = line.split(/(\s+|,|\(|\)|=|<|>|!=|\+|-|\*|\/)/);

  tokens.forEach((token, idx) => {
    const upper = token.toUpperCase();
    if (keywords.includes(upper)) {
      parts.push(
        <span key={idx} className="text-[#ff79c6] font-bold">
          {token}
        </span>
      );
    } else if (/^'.*'$|^".*"$/.test(token)) {
      parts.push(
        <span key={idx} className="text-[#f1fa8c]">
          {token}
        </span>
      );
    } else if (/^\d+$/.test(token)) {
      parts.push(
        <span key={idx} className="text-[#bd93f9]">
          {token}
        </span>
      );
    } else if (/^[A-Z_]+$/.test(token) && token.length > 2) {
      parts.push(
        <span key={idx} className="text-[#50fa7b]">
          {token}
        </span>
      );
    } else {
      parts.push(<span key={idx} className="text-[#f8f8f2]">{token}</span>);
    }
  });

  return <>{parts}</>;
}

// Generate line-by-line explanations for standard SQL clauses if not explicitly provided
function generateLineBreakdown(lines: string[]) {
  const breakdown: { lineNumber: number; text: string }[] = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('--')) return;

    const upper = trimmed.toUpperCase();
    let explanation = '';

    if (upper.startsWith('WITH')) {
      explanation = 'Defines Common Table Expression (CTE) block for modular query building.';
    } else if (upper.startsWith('SELECT')) {
      explanation = 'Projects target columns and analytical expressions.';
    } else if (upper.startsWith('FROM')) {
      explanation = 'Specifies physical source table or upstream CTE.';
    } else if (upper.startsWith('LEFT JOIN') || upper.startsWith('INNER JOIN') || upper.startsWith('JOIN')) {
      explanation = 'Combines related business data rows based on join keys.';
    } else if (upper.startsWith('ON')) {
      explanation = 'Defines join predicate relationship conditions.';
    } else if (upper.startsWith('WHERE')) {
      explanation = 'Filters row-level records before grouping or aggregation.';
    } else if (upper.startsWith('GROUP BY')) {
      explanation = 'Aggregates row records into summary buckets.';
    } else if (upper.startsWith('HAVING')) {
      explanation = 'Filters aggregated groups based on summary predicate metrics.';
    } else if (upper.startsWith('ORDER BY')) {
      explanation = 'Sorts final result set by specified sort keys.';
    } else if (upper.startsWith('LIMIT') || upper.startsWith('FETCH')) {
      explanation = 'Restricts total output rows returned to caller.';
    } else if (upper.includes('PARTITION BY') || upper.includes('OVER')) {
      explanation = 'Computes window analytical function metrics across frame partitions.';
    } else {
      explanation = `Executes SQL evaluation logic for line ${index + 1}.`;
    }

    breakdown.push({ lineNumber: index + 1, text: explanation });
  });

  return breakdown;
}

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

  const lines = syntax.code.split('\n');
  const lineBreakdown = generateLineBreakdown(lines);

  // Mock expected output table rows for demonstration
  const sampleOutputRows = [
    { customer_id: 'CUST-10492', total_orders: '48', total_spent: '$14,290.00', status: 'ACTIVE' },
    { customer_id: 'CUST-88301', total_orders: '32', total_spent: '$11,840.50', status: 'ACTIVE' },
    { customer_id: 'CUST-40192', total_orders: '29', total_spent: '$10,120.00', status: 'ACTIVE' },
  ];

  return (
    <section id="syntax" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="syntax-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="syntax-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Terminal className="w-5 h-5 text-accent" />
          <span>Production SQL Example</span>
        </h2>
        <span className="text-xs font-mono text-accent uppercase tracking-wider bg-accent/10 px-3 py-1 rounded-full font-semibold border border-accent/20">
          {syntax.language || 'SQL'}
        </span>
      </div>

      <Card className="bg-[#0d1117] border border-border/80 overflow-hidden shadow-xl rounded-2xl">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-border/60 text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-accent" />
            <span className="font-bold text-foreground">
              {syntax.filename || 'production_query.sql'}
            </span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-2 text-foreground transition-all border border-border/80 font-sans text-xs font-semibold shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-success" />
                <span className="text-success font-sans">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="font-sans">Copy SQL</span>
              </>
            )}
          </button>
        </div>

        {/* Code Container with Line Numbers */}
        <div className="p-4 md:p-6 overflow-x-auto bg-[#0d1117] font-mono text-sm leading-relaxed">
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx} className="hover:bg-[#161b22]/60 transition-colors">
                  {/* Line Number Gutter */}
                  <td className="w-10 select-none text-right pr-4 text-xs font-mono text-muted-foreground/40 border-r border-border/30">
                    {idx + 1}
                  </td>
                  {/* SQL Code Content */}
                  <td className="pl-4 whitespace-pre font-mono">
                    {highlightSql(line)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Expected Output Table Section */}
        <div className="p-4 md:p-5 bg-[#161b22]/80 border-t border-border/60 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
            <Table className="w-4 h-4" /> Expected Query Output
          </div>
          <div className="overflow-x-auto rounded-xl border border-border/60 bg-[#0d1117]">
            <table className="w-full text-xs font-mono text-left">
              <thead className="bg-[#161b22] text-foreground border-b border-border/60 font-semibold">
                <tr>
                  <th className="p-2.5">customer_id</th>
                  <th className="p-2.5">total_orders</th>
                  <th className="p-2.5">total_spent</th>
                  <th className="p-2.5">status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                {sampleOutputRows.map((row, i) => (
                  <tr key={i} className="hover:bg-[#161b22]/40">
                    <td className="p-2.5 font-bold text-accent">{row.customer_id}</td>
                    <td className="p-2.5">{row.total_orders}</td>
                    <td className="p-2.5 text-foreground">{row.total_spent}</td>
                    <td className="p-2.5 text-success">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Line-by-Line Query Explanation */}
        <div className="p-4 md:p-6 bg-[#161b22] border-t border-border/80 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
            <ListOrdered className="w-4 h-4" /> Line-by-Line Query Explanation
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {lineBreakdown.slice(0, 8).map(({ lineNumber, text }) => (
              <div
                key={lineNumber}
                className="p-2.5 rounded-lg bg-[#0d1117] border border-border/50 flex items-start gap-2.5 text-muted-foreground"
              >
                <span className="px-2 py-0.5 rounded bg-accent/15 text-accent font-bold font-mono text-[11px] flex-none">
                  Line {lineNumber}
                </span>
                <span className="leading-relaxed">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}
