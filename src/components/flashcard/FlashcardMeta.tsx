import { Difficulty } from "@/types";
import { DifficultyBadge } from "./DifficultyBadge";
import { Badge } from "@/components/ui/Badge";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlashcardMetaProps {
  category: string;
  difficulty: Difficulty;
  tags?: string[];
  readingTime?: string;
  className?: string;
}

export function FlashcardMeta({
  category,
  difficulty,
  tags = [],
  readingTime,
  className,
}: FlashcardMetaProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      <div className="flex items-center gap-1.5 rounded-full bg-surface-1 px-3 py-1 text-xs font-semibold text-foreground border border-border">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        {category}
      </div>
      
      <DifficultyBadge difficulty={difficulty} />

      {readingTime && (
        <div className="flex items-center gap-1 text-xs font-medium text-faint bg-surface-1 px-2.5 py-1 rounded-full border border-border">
          <Clock className="w-3 h-3 text-accent" />
          <span>{readingTime}</span>
        </div>
      )}
      
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 ml-1">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-muted-foreground font-normal text-xs">
              #{tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
