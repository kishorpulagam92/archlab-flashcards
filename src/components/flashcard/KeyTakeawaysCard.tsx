import { CheckCircle2, ListChecks } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface KeyTakeawaysCardProps {
  keyTakeaways: string[];
}

export function KeyTakeawaysCard({ keyTakeaways }: KeyTakeawaysCardProps) {
  if (!keyTakeaways || keyTakeaways.length === 0) return null;

  return (
    <section className="mb-12 animate-slide-up" aria-labelledby="takeaways-heading">
      <div className="flex items-center gap-2 mb-4">
        <ListChecks className="w-5 h-5 text-accent" />
        <h2 id="takeaways-heading" className="text-xl font-bold text-foreground">
          Key Takeaways
        </h2>
      </div>

      <Card className="p-6 md:p-8 bg-surface-1 border-border">
        <ul className="space-y-3.5">
          {keyTakeaways.map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-beginner flex-shrink-0 mt-0.5" />
              <span className="text-base text-foreground leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
