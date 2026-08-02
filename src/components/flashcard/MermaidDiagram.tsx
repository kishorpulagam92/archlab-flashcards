"use client";

import React, { useEffect, useRef, useState } from "react";

interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

export function MermaidDiagram({ chart, caption }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const renderDiagram = async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          themeVariables: {
            darkMode: true,
            background: "transparent",
            mainBkg: "#0f172a",
            primaryColor: "#1e293b",
            primaryTextColor: "#f8fafc",
            primaryBorderColor: "#3b82f6",
            lineColor: "#38bdf8",
            secondaryColor: "#334155",
            tertiaryColor: "#1e1b4b",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "13px",
          },
          flowchart: {
            htmlLabels: true,
            curve: "basis",
          },
        });

        const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        if (isMounted) {
          setSvgContent(svg);
          setError(null);
        }
      } catch (err: unknown) {
        if (isMounted) {
          console.error("Mermaid rendering error:", err);
          setError(err instanceof Error ? err.message : "Failed to render Mermaid diagram");
        }
      }
    };

    if (chart) {
      renderDiagram();
    }

    return () => {
      isMounted = false;
    };
  }, [chart]);

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-surface-1/90 border border-warning/30 font-mono text-xs text-muted-foreground overflow-x-auto">
        <pre className="whitespace-pre">{chart}</pre>
        {caption && <p className="mt-2 text-xs text-muted-foreground italic text-center">{caption}</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center w-full my-2">
      <div
        ref={containerRef}
        className="w-full flex justify-center items-center overflow-x-auto p-4 md:p-6 rounded-xl bg-surface-1/80 border border-border/80 shadow-inner text-foreground [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:mx-auto"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
      {caption && (
        <p className="mt-3 text-xs text-muted-foreground italic text-center font-medium">
          {caption}
        </p>
      )}
    </div>
  );
}
