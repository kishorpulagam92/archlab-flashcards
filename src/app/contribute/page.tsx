import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, CheckCircle2, GitPullRequest } from 'lucide-react';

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

export const metadata: Metadata = {
  title: 'Contribute',
  description: 'Contribute new flashcards and improve open source data engineering education.',
};

export default function ContributePage() {
  return (
    <Container className="py-12 max-w-4xl animate-fade-in space-y-12">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider">
          Open Source Community
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Contribute to ArchLab Flashcards
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          ArchLab Flashcards is built by engineers for engineers. Help us build the world&apos;s largest open-source visual knowledge base for Data Engineering, Data Architecture, and AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 space-y-3 bg-surface-0 border-border">
          <FileText className="w-8 h-8 text-accent mb-2" />
          <h3 className="font-semibold text-lg text-foreground">1. Write MDX</h3>
          <p className="text-sm text-muted-foreground">
            Author a new flashcard file in <code className="text-accent text-xs bg-surface-2 px-1.5 py-0.5 rounded">src/content/flashcards/</code> following our simple frontmatter format.
          </p>
        </Card>

        <Card className="p-6 space-y-3 bg-surface-0 border-border">
          <GitPullRequest className="w-8 h-8 text-accent mb-2" />
          <h3 className="font-semibold text-lg text-foreground">2. Submit PR</h3>
          <p className="text-sm text-muted-foreground">
            Open a Pull Request on GitHub. Community reviewers will check accuracy, clarity, and formatting.
          </p>
        </Card>

        <Card className="p-6 space-y-3 bg-surface-0 border-border">
          <CheckCircle2 className="w-8 h-8 text-accent mb-2" />
          <h3 className="font-semibold text-lg text-foreground">3. Publish</h3>
          <p className="text-sm text-muted-foreground">
            Once merged, your flashcard is statically built and deployed globally to help thousands of engineers.
          </p>
        </Card>
      </div>

      <Card className="p-8 bg-surface-1 border-border-hover space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Flashcard Guidelines</h2>
          <p className="text-sm text-muted-foreground">
            Every flashcard should answer 5 questions:
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <strong>What is it?</strong> — Concise definition
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <strong>Why does it matter?</strong> — Real enterprise impact
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <strong>Key Takeaways</strong> — 3–5 bullet points
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <strong>Real-World Example</strong> — Code or scenario
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <strong>Interview Question</strong> — Q&amp;A model answer
          </li>
        </ul>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/archlab/flashcards"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="gap-2">
              <GithubIcon className="w-4 h-4" />
              View Repository on GitHub
            </Button>
          </a>
        </div>
      </Card>
    </Container>
  );
}
