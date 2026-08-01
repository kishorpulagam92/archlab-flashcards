import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'difficulty'
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
}

function Badge({ className, variant = "default", difficulty, ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
  
  const variants = {
    default: "border-transparent bg-accent-muted text-accent hover:bg-accent/20",
    secondary: "border-transparent bg-surface-2 text-muted-foreground",
    outline: "text-foreground border-border hover:bg-surface-1",
    difficulty: difficulty === 'beginner' 
        ? "border-transparent bg-beginner/10 text-beginner" 
        : difficulty === 'intermediate'
        ? "border-transparent bg-intermediate/10 text-intermediate"
        : difficulty === 'advanced'
        ? "border-transparent bg-advanced/10 text-advanced"
        : "border-transparent bg-surface-2 text-foreground"
  }

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} />
  )
}

export { Badge }
