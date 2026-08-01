import { cn } from "@/lib/utils";
import { Difficulty } from "@/types";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  className?: string;
}

const difficultyConfig = {
  beginner: "bg-beginner/15 text-beginner",
  intermediate: "bg-intermediate/15 text-intermediate",
  advanced: "bg-advanced/15 text-advanced",
};

export function DifficultyBadge({ difficulty, className }: DifficultyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize",
        difficultyConfig[difficulty],
        className
      )}
    >
      {difficulty}
    </span>
  );
}
