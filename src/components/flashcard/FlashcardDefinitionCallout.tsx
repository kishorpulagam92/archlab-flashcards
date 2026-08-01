import { BookOpen } from "lucide-react";

interface FlashcardDefinitionCalloutProps {
  definition: string;
}

export function FlashcardDefinitionCallout({ definition }: FlashcardDefinitionCalloutProps) {
  if (!definition) return null;

  return (
    <section 
      className="mb-10 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-accent-muted/25 via-accent-muted/10 to-surface-1 border border-accent/30 shadow-sm animate-slide-up relative overflow-hidden"
      aria-label="Core Definition"
    >
      <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-3">
        <BookOpen className="w-4 h-4" />
        <span>Core Definition</span>
      </div>
      <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed">
        {definition}
      </p>
    </section>
  );
}
