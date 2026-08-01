import Link from "next/link";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-28">
      {/* Background radial glow effect */}
      <div className="absolute inset-0 bg-surface-0/50 -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-72 bg-accent/15 blur-[120px] rounded-full -z-10 pointer-events-none" />
      
      <Container className="flex flex-col items-center text-center">
        {/* Open Source Pill Badge */}
        <div className="animate-slide-up">
          <Badge variant="outline" className="mb-6 px-3.5 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-medium text-xs gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Source Learning Platform</span>
          </Badge>
        </div>
        
        {/* Exact Title Requested */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up balance-text">
          <span className="text-foreground">ArchLab </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent to-accent/70">
            Flashcards
          </span>
        </h1>
        
        {/* Exact Subtitle Requested */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up balance-text font-normal leading-relaxed">
          Master Data Engineering &amp; AI One Concept at a Time
        </p>
        
        {/* Primary Action Button & Quick Search Input */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-lg mx-auto mb-12 animate-slide-up">
          {/* Requested Primary Button */}
          <Link href="/browse" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto px-8 gap-2 font-semibold text-base shadow-glow">
              <span>Browse Flashcards</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          {/* Quick Search Shortcut */}
          <Link 
            href="/search" 
            className="group flex items-center justify-between gap-3 w-full sm:w-auto bg-surface-1 border border-border hover:border-accent/40 rounded-lg px-4 py-2.5 text-left shadow-sm transition-all text-sm"
          >
            <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground">
              <Search className="h-4 w-4 text-accent" />
              <span>Search terms...</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-surface-2 text-[10px] font-mono text-faint">
              ⌘K
            </kbd>
          </Link>
        </div>
        
        {/* Quality Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-faint border-t border-border/40 pt-8 w-full max-w-md">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Interactive Cards</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Interview Q&amp;A</span>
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
