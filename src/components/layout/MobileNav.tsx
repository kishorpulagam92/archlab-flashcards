"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { X, Search, Layers } from "lucide-react"
import { mainNav } from "@/config/navigation"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname()

  // Prevent scrolling when mobile nav is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col bg-background/98 backdrop-blur-xl p-6 lg:hidden animate-slide-down"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Header row */}
      <div className="flex items-center justify-between pb-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2" onClick={onClose}>
          <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            <span className="text-accent">ArchLab</span>
            <span className="text-foreground ml-1">Flashcards</span>
          </span>
        </Link>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close menu" className="w-9 h-9 px-0">
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Main navigation list */}
      <nav className="flex flex-col gap-2 py-6 flex-1 overflow-y-auto">
        <Link
          href="/search"
          className="flex items-center gap-3 px-4 py-3 text-lg font-medium text-muted-foreground rounded-lg bg-surface-1 hover:text-foreground mb-4"
          onClick={onClose}
        >
          <Search className="h-5 w-5 text-accent" />
          <span>Search Flashcards</span>
        </Link>

        {mainNav?.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-3 text-xl font-semibold rounded-lg transition-colors",
                isActive
                  ? "text-accent bg-accent/10 font-bold"
                  : "text-foreground hover:bg-surface-1"
              )}
              onClick={onClose}
            >
              <span>{item.title}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer link in mobile drawer */}
      <div className="pt-6 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
        <span>ArchLab Open Source</span>
        <a 
          href="https://github.com/archlab/flashcards"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-accent hover:underline font-medium"
        >
          <GithubIcon className="w-4 h-4" />
          GitHub
        </a>
      </div>
    </div>
  )
}
