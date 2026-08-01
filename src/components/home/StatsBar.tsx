import { BookOpen, Layers, Code2, Globe } from "lucide-react";
import { Container } from "@/components/layout";

interface StatsBarProps {
  categoryCount?: number;
  cardCount?: number;
}

export function StatsBar({ categoryCount = 10, cardCount }: StatsBarProps) {
  const stats = [
    {
      label: "Categories",
      value: categoryCount.toString(),
      icon: BookOpen,
    },
    ...(cardCount !== undefined
      ? [
          {
            label: "Flashcards",
            value: cardCount.toString(),
            icon: Layers,
          },
        ]
      : []),
    {
      label: "Open Source",
      value: "100%",
      icon: Code2,
    },
    {
      label: "Free Forever",
      value: "$0",
      icon: Globe,
    },
  ];

  return (
    <section className="py-12 border-y border-border bg-surface-0">
      <Container>
        <div className={`grid grid-cols-2 ${cardCount !== undefined ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-6 text-center md:divide-x divide-border`}>
          {stats.map((stat, i) => (
            <div 
              key={stat.label} 
              className="flex flex-col items-center justify-center py-4 md:py-0 px-2 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-surface-2 text-accent mb-3">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
