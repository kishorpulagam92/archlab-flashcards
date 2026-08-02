import { BookOpen, Layers, Clock, Sparkles } from "lucide-react";
import { Container } from "@/components/layout";

export function StatsBar() {
  const stats = [
    {
      label: "Lessons",
      value: "58+",
      description: "Structured Data Engineering Lessons",
      icon: BookOpen,
    },
    {
      label: "Learning Modules",
      value: "10",
      description: "Progressive Certification Curriculum",
      icon: Layers,
    },
    {
      label: "Hours of Learning",
      value: "23+",
      description: "Deep Technical Content",
      icon: Clock,
    },
    {
      label: "Free & Open Source",
      value: "100%",
      description: "Community Driven & Open Access",
      icon: Sparkles,
    },
  ];

  return (
    <section className="w-full border-y border-border bg-surface-0/60 py-8 my-4">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center p-4 rounded-xl bg-surface-1/40 border border-border/50 hover:border-accent/30 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-1">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-foreground mb-0.5">
                  {stat.label}
                </span>
                <span className="text-xs text-faint">
                  {stat.description}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
