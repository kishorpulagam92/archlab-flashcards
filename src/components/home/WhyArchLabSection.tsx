import { Layers, Briefcase, FileCode2, GraduationCap, Sparkles } from "lucide-react";
import { Container } from "@/components/layout";
import { Badge } from "@/components/ui/Badge";

export function WhyArchLabSection() {
  const features = [
    {
      title: "Structured Learning",
      description: "Step-by-step progressive curriculum modules built like professional certification courses. Every module builds on the previous one to forge genuine engineering intuition.",
      icon: Layers,
      highlight: "10 Modules · 58 Lessons",
    },
    {
      title: "Enterprise Examples",
      description: "Real production incident breakdowns, performance trade-offs, and battle-tested patterns from top-tier tech companies and high-throughput data platforms.",
      icon: Briefcase,
      highlight: "Real Production Outages",
    },
    {
      title: "Architecture Diagrams",
      description: "High-resolution Mermaid architecture blueprints illustrating physical execution steps, memory allocations, partition pruning, and data flows.",
      icon: FileCode2,
      highlight: "Interactive Visuals",
    },
    {
      title: "Interview Preparation",
      description: "Tiered technical interview questions (Beginner, Intermediate, Senior) with full architectural answers, candidate pitfalls, and follow-up topics.",
      icon: GraduationCap,
      highlight: "170+ Tiered Questions",
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <Badge
            variant="outline"
            className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Why ArchLab
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Built for Enterprise Data Engineers
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Move beyond syntax memorization. Develop deep architectural intuition with our open-source learning platform.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-8 rounded-3xl bg-surface-0 border border-border hover:border-accent/40 transition-all space-y-4 shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-105 transition-transform shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-surface-1 border border-border text-accent font-semibold">
                    {feature.highlight}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
