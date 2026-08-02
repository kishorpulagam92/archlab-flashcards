import Link from "next/link";
import { Search, ArrowRight, Sparkles, Layers } from "lucide-react";
import { Container } from "@/components/layout";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background radial glow effect */}
      <div className="absolute inset-0 bg-surface-0/50 -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-accent/15 blur-[130px] rounded-full -z-10 pointer-events-none" />

      <Container className="flex flex-col items-center text-center">
        {/* Open Source Pill Badge */}
        <div className="animate-slide-up">
          <Badge
            variant="outline"
            className="mb-6 px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-medium text-xs gap-2 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Source Enterprise Learning Platform</span>
          </Badge>
        </div>

        {/* Exact Headline Requested */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up balance-text">
          <span className="text-foreground">Master Enterprise </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent to-accent/70">
            Data Engineering &amp; AI
          </span>
        </h1>

        {/* Exact Subheadline Requested */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-slide-up balance-text font-normal leading-relaxed">
          Structured learning paths, enterprise architecture blueprints, production-ready examples, and interview preparation for modern data engineers.
        </p>

        {/* Action Buttons & Quick Search */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl mx-auto mb-12 animate-slide-up">
          {/* Primary CTA */}
          <Link href="/sql" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto px-8 gap-2 font-semibold text-base shadow-glow">
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          {/* Secondary CTA */}
          <Link href="/sql" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto px-6 gap-2 font-semibold text-base border-border hover:border-accent/40 bg-surface-1">
              <Layers className="w-4 h-4 text-accent" />
              <span>Browse Learning Paths</span>
            </Button>
          </Link>
        </div>

        {/* Quick Search Bar */}
        <div className="w-full max-w-md mx-auto animate-slide-up">
          <Link
            href="/search"
            className="group flex items-center justify-between gap-3 bg-surface-1/90 border border-border hover:border-accent/50 rounded-xl px-4 py-3 text-left shadow-sm transition-all text-sm backdrop-blur"
          >
            <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground">
              <Search className="h-4 w-4 text-accent" />
              <span>Search 58+ lessons, architectures, SQL patterns...</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-surface-2 text-[10px] font-mono text-faint">
              ⌘K
            </kbd>
          </Link>
        </div>

        {/* Quality Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-faint border-t border-border/40 pt-8 mt-12 w-full max-w-lg">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Structured Paths</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Mermaid Architecture Blueprints</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>100% Free &amp; Open Source</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
