import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for ArchLab Flashcards open-source educational platform.',
};

export default function PrivacyPage() {
  return (
    <Container className="py-12 max-w-3xl animate-fade-in space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-faint">
          Last updated: August 1, 2026
        </p>
      </div>

      <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
        <p>
          ArchLab Flashcards is a completely free, open-source static educational website. We respect your privacy and are committed to protecting it.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-6">1. Information We Collect</h2>
        <p>
          We do not collect, store, or transmit any personal data, user accounts, or financial details. We do not use tracking cookies or third-party advertising scripts.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-6">2. Local Storage</h2>
        <p>
          We use your browser&apos;s <code className="text-accent text-xs bg-surface-2 px-1.5 py-0.5 rounded">localStorage</code> solely to save your visual theme preference (Dark Mode vs. Light Mode). This preference stays strictly on your device and is never sent to any server.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-6">3. External Links</h2>
        <p>
          Our site contains links to external resources, such as GitHub. We are not responsible for the privacy practices or content of external websites.
        </p>

        <h2 className="text-xl font-semibold text-foreground mt-6">4. Open Source</h2>
        <p>
          The entire codebase of ArchLab Flashcards is open source under the MIT License. You can inspect the source code on GitHub at any time.
        </p>
      </div>
    </Container>
  );
}
