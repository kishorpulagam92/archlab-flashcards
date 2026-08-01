import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer"
    
    const variants = {
      primary: "bg-accent text-background hover:bg-accent-hover shadow-sm font-bold",
      secondary: "bg-surface-2 text-foreground hover:bg-surface-3 border border-border shadow-sm",
      ghost: "hover:bg-surface-1 hover:text-foreground text-muted-foreground",
      outline: "border border-border bg-transparent hover:bg-surface-1 text-foreground hover:border-border-hover"
    }
    
    const sizes = {
      sm: "min-h-[40px] sm:min-h-[36px] min-w-[40px] px-3.5 py-1.5 text-xs sm:text-sm rounded-md",
      md: "min-h-[44px] sm:min-h-[40px] min-w-[44px] px-4 py-2.5 text-sm rounded-lg",
      lg: "min-h-[48px] min-w-[48px] px-8 py-3 text-base rounded-xl"
    }

    const classes = cn(baseStyles, variants[variant], sizes[size], className)

    if (asChild && React.isValidElement(props.children)) {
      return React.cloneElement(props.children as React.ReactElement<any>, {
        className: cn(classes, (props.children as React.ReactElement<any>).props.className),
        ref,
        ...props,
        children: (props.children as React.ReactElement<any>).props.children
      });
    }

    return (
      <button
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
