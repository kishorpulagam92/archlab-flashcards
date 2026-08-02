import * as React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Container } from "./Container";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

// Custom Github SVG Icon
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface-0/60 py-12 text-sm text-muted-foreground mt-auto">
      <Container className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Logo & Platform Mission */}
          <div className="space-y-2 max-w-sm">
            <Link 
              href="/" 
              className="flex items-center gap-2.5 group outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
              aria-label="ArchLab Learn Home"
            >
              <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-105 transition-transform shadow-sm">
                <GraduationCap className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <span className="font-extrabold text-base text-foreground tracking-tight">
                <span className="text-accent">ArchLab</span> Learn
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Open-source learning platform for Enterprise Data Engineers, Analytics Engineers, Data Architects, and AI Engineers.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Footer Navigation">
            {footerNav.map((item: { title: string; href: string; external?: boolean }) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors py-2 px-3 rounded-lg bg-surface-1 border border-border"
                  aria-label="View ArchLab GitHub repository"
                >
                  <GithubIcon className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {item.title}
                </Link>
              )
            ))}
          </nav>
        </div>

        {/* Copyright & License Notice */}
        <div className="pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-faint">
          <p>© {new Date().getFullYear()} ArchLab Learn. 100% Free &amp; Open Source (CC BY-SA 4.0).</p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
