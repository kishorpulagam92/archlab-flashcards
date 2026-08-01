import { Layers, Network, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Diagram } from "@/types";

interface ArchitectureDiagramPlaceholderProps {
  diagram?: Diagram;
  title: string;
}

export function ArchitectureDiagramPlaceholder({ diagram, title }: ArchitectureDiagramPlaceholderProps) {
  return (
    <section className="mb-12 animate-slide-up" aria-labelledby="diagram-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="diagram-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Network className="w-5 h-5 text-accent" />
          <span>Architecture Blueprint</span>
        </h2>
        <span className="text-xs font-mono text-faint bg-surface-2 px-2.5 py-1 rounded-md">
          {diagram?.type?.toUpperCase() ?? 'SYSTEM ARCHITECTURE'}
        </span>
      </div>

      <Card className="p-6 md:p-8 bg-surface-0 border-border relative overflow-hidden group">
        {/* Subtle grid pattern background for blueprint style */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.28_0.02_260/0.15)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.28_0.02_260/0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {diagram?.url ? (
          <div className="relative z-10 flex flex-col items-center justify-center text-center py-4">
            <img 
              src={diagram.url} 
              alt={diagram.alt ?? title} 
              className="max-w-full h-auto rounded-lg border border-border shadow-md"
            />
            {diagram.caption && (
              <p className="mt-3 text-xs text-muted-foreground italic">{diagram.caption}</p>
            )}
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center justify-center text-center py-10 px-4 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
              <Layers className="w-7 h-7" />
            </div>
            
            <div className="max-w-md space-y-2">
              <h3 className="font-bold text-lg text-foreground">
                {title} Architecture Blueprint
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Visual data flow and system layer topology for {title}. Displays input producers, compute engines, storage, and downstream consumers.
              </p>
            </div>

            {/* Simulated Data Flow Pipeline Diagram Placeholder */}
            <div className="w-full max-w-xl grid grid-cols-3 gap-3 pt-4">
              <div className="p-3 rounded-lg bg-surface-1 border border-border text-xs font-mono text-muted-foreground flex flex-col items-center justify-center">
                <span className="text-accent font-bold">1. Ingestion</span>
                <span className="text-[10px] text-faint">Raw Streams / Logs</span>
              </div>
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/30 text-xs font-mono text-accent flex flex-col items-center justify-center font-bold shadow-sm">
                <span>2. Engine</span>
                <span className="text-[10px] text-accent/80 font-normal">Stateful Processing</span>
              </div>
              <div className="p-3 rounded-lg bg-surface-1 border border-border text-xs font-mono text-muted-foreground flex flex-col items-center justify-center">
                <span className="text-foreground font-bold">3. Serving</span>
                <span className="text-[10px] text-faint">Warehouse / BI</span>
              </div>
            </div>
          </div>
        )}
      </Card>
    </section>
  );
}
