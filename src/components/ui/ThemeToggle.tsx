"use client"

import * as React from "react"
import { Moon, Sun, Laptop } from "lucide-react"
import { useTheme } from "@/hooks/useTheme"
import { Button } from "./Button"

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const handleNextTheme = () => {
    if (theme === 'dark') {
      setTheme('light')
    } else if (theme === 'light') {
      setTheme('system')
    } else {
      setTheme('dark')
    }
  }

  if (!mounted) {
    return (
      <Button 
        variant="ghost" 
        size="sm" 
        className="w-9 h-9 px-0 text-muted-foreground"
        aria-label="Toggle theme"
      >
        <Moon className="h-4 w-4" />
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={handleNextTheme} 
      aria-label={`Current theme: ${theme}. Click to switch theme.`}
      title={`Theme Mode: ${theme.toUpperCase()} (Click to cycle Light / Dark / System)`}
      className="w-9 h-9 px-0 text-muted-foreground hover:text-foreground relative group"
    >
      {theme === 'system' ? (
        <Laptop className="h-4 w-4 text-accent transition-transform group-hover:scale-110" />
      ) : isDark ? (
        <Sun className="h-4 w-4 text-warning transition-transform group-hover:scale-110" />
      ) : (
        <Moon className="h-4 w-4 text-accent transition-transform group-hover:scale-110" />
      )}
    </Button>
  )
}
