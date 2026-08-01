import type { MDXComponents } from 'mdx/types';

/**
 * MDX component overrides for flashcard content rendering.
 * Maps standard HTML elements to styled equivalents.
 * Required by @next/mdx for App Router integration.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-3 mt-8">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-foreground mb-2 mt-6">
        {children}
      </h3>
    ),

    // Body text
    p: ({ children }) => (
      <p className="text-base leading-7 text-muted-foreground mb-4">
        {children}
      </p>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-4 ml-2">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-1 text-muted-foreground mb-4 ml-2">
        {children}
      </ol>
    ),

    // Code
    code: ({ children }) => (
      <code className="bg-surface-2 text-accent px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="bg-surface-2 border border-border rounded-lg p-4 overflow-x-auto mb-4 text-sm">
        {children}
      </pre>
    ),

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-4 italic text-muted-foreground my-4">
        {children}
      </blockquote>
    ),

    // Table
    table: ({ children }) => (
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm text-muted-foreground">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="text-left font-semibold text-foreground px-4 py-2 border-b border-border">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-2 border-b border-border/50">
        {children}
      </td>
    ),

    // Links
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-accent hover:text-accent/80 underline underline-offset-4 transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),

    // Horizontal rule
    hr: () => <hr className="border-border my-8" />,

    // Spread any additional custom components
    ...components,
  };
}
