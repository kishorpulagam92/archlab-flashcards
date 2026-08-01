import Link from "next/link";
import { ArrowLeft, Clock, Bookmark } from "lucide-react";
import { DifficultyBadge } from "./DifficultyBadge";
import { Badge } from "@/components/ui/Badge";
import type { FlashcardMeta } from "@/types";

interface FlashcardHeaderProps {
  meta: FlashcardMeta;
  categoryName: string;
}

export function FlashcardHeader({ meta, categoryName }: FlashcardHeaderProps) {
  return (
    <header className="mb-10 space-y-6 animate-slide-up">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center justify-between">
        <Link 
          href={`/categories/${meta.category}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to {categoryName}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button 
            type="button" 
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-1 transition-colors"
            title="Bookmark Flashcard"
            aria-label="Bookmark flashcard"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Main Title */}
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground balance-text leading-tight">
        {meta.title}
      </h1>

      {/* Metadata Row: Category badge, Difficulty badge, Reading time, Tags */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {/* Category Badge */}
        <Link href={`/categories/${meta.category}`}>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/30 px-3.5 py-1 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{categoryName}</span>
          </div>
        </Link>

        {/* Difficulty Badge */}
        <DifficultyBadge difficulty={meta.difficulty} />

        {/* Reading Time */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-surface-1 px-3 py-1 rounded-full border border-border">
          <Clock className="w-3.5 h-3.5 text-accent" />
          <span>{meta.readingTime || "2 min read"}</span>
        </div>

        {/* Searchable Tags */}
        {meta.tags && meta.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:ml-auto">
            {meta.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs font-mono text-faint bg-surface-0">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
