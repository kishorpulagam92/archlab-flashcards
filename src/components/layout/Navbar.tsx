"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Menu, GraduationCap } from "lucide-react"
import { Container } from "./Container"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { Button } from "@/components/ui/Button"
import { MobileNav } from "./MobileNav"
import { mainNav } from "@/config/navigation"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false)
  const pathname = usePathname()

  // Global ⌘K / Ctrl+K keyboard shortcut listener for instant search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        window.location.href = '/search'
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      {/* Accessible Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 px-4 py-2 bg-accent text-background font-bold rounded-lg shadow-lg"
      >
        Skip to main content
      </a>

      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo & Main Nav */}
          <div className="flex items-center gap-6 md:gap-8">
            <Link 
              href="/" 
              className="flex items-center gap-2.5 group outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
              aria-label="ArchLab Learn Home"
            >
              {/* Product Logo Icon */}
              <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-105 group-hover:bg-accent group-hover:text-background transition-all duration-200 shadow-sm">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-extrabold text-lg tracking-tight">
                <span className="text-accent">ArchLab</span>
                <span className="text-foreground ml-1.5 font-bold">Learn</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
              {mainNav.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5",
                      isActive
                        ? "text-accent bg-accent/10 font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface-1"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{item.title}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.2 text-[10px] font-mono font-bold rounded bg-accent/20 text-accent uppercase">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Right Action Controls: Search Button, Theme Toggle, Mobile Drawer */}
          <div className="flex items-center gap-2">
            <Link href="/search">
              <Button
                variant="ghost"
                size="sm"
                className="h-9 px-3 gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground bg-surface-1 border border-border"
                aria-label="Search learning paths and lessons (Press ⌘K)"
                title="Search learning paths (⌘K)"
              >
                <Search className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-surface-2 rounded border border-border text-faint">
                  ⌘K
                </kbd>
              </Button>
            </Link>

            {/* Light/Dark Mode Toggle */}
            <ThemeToggle />

            {/* Mobile Hamburger Drawer Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden w-9 h-9 px-0 text-muted-foreground hover:text-foreground"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={isMobileNavOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
      
      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </header>
  )
}
