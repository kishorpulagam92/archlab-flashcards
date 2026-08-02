'use client';

import { useState } from 'react';
import { List, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TocItem {
  id: string;
  label: string;
}

export interface TableOfContentsProps {
  items: TocItem[];
  activeId?: string;
  className?: string;
}

export function TableOfContents({ items, activeId, className }: TableOfContentsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Sticky TOC (Right Sidebar) */}
      <aside className={cn('hidden xl:block w-64 flex-none pl-6 border-l border-border/60 text-xs', className)}>
        <div className="sticky top-24 space-y-3">
          <div className="flex items-center gap-2 font-bold text-foreground uppercase tracking-wider text-[11px]">
            <List className="w-3.5 h-3.5 text-accent" />
            <span>On This Page</span>
          </div>

          <nav aria-label="Table of Contents" className="space-y-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    'block py-1 px-2 rounded-md transition-colors leading-relaxed truncate',
                    isActive
                      ? 'bg-accent/10 text-accent font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-1'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Collapsible TOC Accordion */}
      <div className="xl:hidden w-full mb-6">
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="w-full p-3 rounded-xl bg-surface-1 border border-border flex items-center justify-between text-xs font-semibold text-foreground shadow-sm"
        >
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-accent" />
            <span>On This Page ({items.length} sections)</span>
          </div>
          <ChevronDown className={cn('w-4 h-4 transition-transform', mobileOpen && 'rotate-180')} />
        </button>

        {mobileOpen && (
          <div className="mt-2 p-3 rounded-xl bg-surface-0 border border-border space-y-1 text-xs shadow-md animate-slide-down">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 px-3.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-1 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
