import * as React from "react";
import { Gauge, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface PerformanceTipsCardProps {
  performanceTips?: string[];
}

export function PerformanceTipsCard({ performanceTips }: PerformanceTipsCardProps) {
  if (!performanceTips || performanceTips.length === 0) return null;

  return (
    <section id="performance" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="performance-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="performance-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Gauge className="w-5 h-5 text-accent" />
          <span>Performance &amp; Optimization</span>
        </h2>
        <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-full">
          Scale &amp; Tuning
        </span>
      </div>

      <Card className="p-6 md:p-8 bg-surface-1 border-accent/20 space-y-4">
        <div className="space-y-3">
          {performanceTips.map((tip, index) => (
            <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-surface-0 border border-border/80">
              <Zap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-sm md:text-base text-foreground leading-relaxed">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
