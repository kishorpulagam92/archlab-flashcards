'use client';

import React, { useState } from 'react';
import { Network, Layers, Cpu, ArrowRight, Eye, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { Diagram } from '@/types';
import { MermaidDiagram } from './MermaidDiagram';
import { cn } from '@/lib/utils';

interface ArchitectureDiagramPlaceholderProps {
  diagram?: Diagram;
  title: string;
}

export function ArchitectureDiagramPlaceholder({ diagram, title }: ArchitectureDiagramPlaceholderProps) {
  const [activeTab, setActiveTab] = useState<'visual' | 'explanation'>('visual');

  // Standard educational Mermaid flow chart representing engine architecture if not specified
  const fallbackMermaid = `
graph TD
    classDef inputStyle fill:#1e293b,stroke:#38bdf8,stroke-width:2px,color:#f8fafc;
    classDef engineStyle fill:#0f172a,stroke:#ff79c6,stroke-width:2px,color:#f8fafc;
    classDef planStyle fill:#1e1b4b,stroke:#a78bfa,stroke-width:2px,color:#f8fafc;
    classDef execStyle fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc;
    classDef outStyle fill:#1c1917,stroke:#fbbf24,stroke-width:2px,color:#f8fafc;

    A["📥 Input: SQL Query Text"] ::: inputStyle --> B["🔍 Parser & AST Builder"] ::: engineStyle
    B --> C["⚡ Cost-Based Optimizer (CBO)"] ::: engineStyle
    C --> D["📋 Physical Execution Plan"] ::: planStyle
    D --> E["⚙️ Physical Operators (Hash Join / Index Scan)"] ::: execStyle
    E --> F["📤 Output: Result Set / Buffer Pool Cache"] ::: outStyle
  `.trim();

  const mermaidChart = diagram?.mermaid || (diagram?.type === 'mermaid' && diagram.code) || fallbackMermaid;
  const isMermaid = true;

  const pipelineSteps = [
    {
      step: '1. Input (SQL Query)',
      icon: '📥',
      description: 'Declarative SQL string submitted by the user or application ORM describing target data.',
    },
    {
      step: '2. Parser & AST',
      icon: '🔍',
      description: 'Lexical analysis validates SQL syntax and builds an Abstract Syntax Tree (AST).',
    },
    {
      step: '3. Cost-Based Optimizer (CBO)',
      icon: '⚡',
      description: 'Evaluates table statistics, catalog metadata, and index selectivity to estimate IO & CPU costs.',
    },
    {
      step: '4. Physical Execution Plan',
      icon: '📋',
      description: 'Translates logical query trees into ordered physical execution nodes with memory budgets.',
    },
    {
      step: '5. Physical Operators',
      icon: '⚙️',
      description: 'Executes physical operators (e.g. Hash Join, Index Range Scan, Vectorized Filter).',
    },
    {
      step: '6. Output & Buffer Pool',
      icon: '📤',
      description: 'Streams result tuple pages into the Buffer Pool cache and returns final output to caller.',
    },
  ];

  return (
    <section id="diagram" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="diagram-heading">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h2 id="diagram-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Network className="w-5 h-5 text-accent" />
          <span>Architecture Blueprint</span>
        </h2>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-1 p-1 bg-surface-1 border border-border rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveTab('visual')}
            className={cn(
              'px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5',
              activeTab === 'visual'
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Eye className="w-3.5 h-3.5" /> Interactive Blueprint
          </button>
          <button
            onClick={() => setActiveTab('explanation')}
            className={cn(
              'px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5',
              activeTab === 'explanation'
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Info className="w-3.5 h-3.5" /> Step Explanation
          </button>
        </div>
      </div>

      <Card className="p-6 md:p-8 bg-surface-0 border-border relative overflow-hidden shadow-lg space-y-6">
        {/* Subtle grid pattern background for blueprint style */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.28_0.02_260/0.15)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.28_0.02_260/0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {activeTab === 'visual' ? (
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Engine Physical Execution Topology
              </span>
              <span className="text-xs text-faint hidden sm:inline">Interactive Mermaid Diagram</span>
            </div>

            {/* Mermaid SVG Render */}
            <div className="p-2 sm:p-4 rounded-2xl bg-surface-1/90 border border-border/80 shadow-inner">
              <MermaidDiagram chart={mermaidChart} caption={diagram?.caption || `Physical architecture diagram for ${title}`} />
            </div>
          </div>
        ) : (
          <div className="relative z-10 space-y-4">
            <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider block">
              Architectural Pipeline Breakdown
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pipelineSteps.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-surface-1 border border-border space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                    <span className="text-base">{item.icon}</span>
                    <span>{item.step}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Short Explanation Section Below Diagram */}
        <div className="relative z-10 pt-4 border-t border-border/60 space-y-2">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-accent" />
            Architecture Key Takeaway
          </h4>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            In modern relational and cloud data warehouse engines, queries undergo physical optimization prior to memory buffer allocation. Understanding this execution pipeline allows data engineers to write SARGable predicates, eliminate unnecessary join shuffles, and prevent expensive disk spilling.
          </p>
        </div>
      </Card>
    </section>
  );
}
