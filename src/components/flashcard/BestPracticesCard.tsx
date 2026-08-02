import * as React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface BestPracticesCardProps {
  bestPractices?: string[];
}

export function BestPracticesCard({ bestPractices }: BestPracticesCardProps) {
  if (!bestPractices || bestPractices.length === 0) return null;

  return (
    <section id="best-practices" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="best-practices-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="best-practices-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-beginner" />
          <span>Best Practices</span>
        </h2>
        <span className="text-xs font-semibold text-beginner uppercase tracking-wider bg-beginner/10 px-2.5 py-1 rounded-full">
          {bestPractices.length} Key Rules
        </span>
      </div>

      <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-4">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bestPractices.map((practice, index) => (
            <li key={index} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-0 border border-border/60 hover:border-beginner/40 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-beginner shrink-0 mt-0.5" />
              <span className="text-sm md:text-base text-foreground font-medium leading-relaxed">
                {practice}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
