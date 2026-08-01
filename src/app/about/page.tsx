import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about ArchLab Flashcards and our mission',
};

export default function AboutPage() {
  return (
    <Container className="py-12 animate-fade-in">
      <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-8">
          About ArchLab Flashcards
        </h1>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            ArchLab Flashcards is designed to provide high-quality, dense, and practical educational material for Data Engineers and AI Engineers. We believe in learning through clear concepts, visual aids, and focused repetition.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Learning Philosophy</h2>
          <ul className="space-y-4 list-none pl-0">
            <li className="flex flex-col space-y-1">
              <strong className="text-foreground">1. Simple</strong>
              <span className="text-muted-foreground">Break down complex concepts into digestible pieces.</span>
            </li>
            <li className="flex flex-col space-y-1">
              <strong className="text-foreground">2. Practical</strong>
              <span className="text-muted-foreground">Focus on real-world applications and use cases.</span>
            </li>
            <li className="flex flex-col space-y-1">
              <strong className="text-foreground">3. Visual</strong>
              <span className="text-muted-foreground">Use diagrams and code snippets to illustrate points clearly.</span>
            </li>
            <li className="flex flex-col space-y-1">
              <strong className="text-foreground">4. Interview-Oriented</strong>
              <span className="text-muted-foreground">Prepare effectively for technical interviews with targeted content.</span>
            </li>
            <li className="flex flex-col space-y-1">
              <strong className="text-foreground">5. Enterprise-Focused</strong>
              <span className="text-muted-foreground">Understand the scale and requirements of enterprise systems.</span>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Flashcard Structure</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Every flashcard is built around a specific content framework to maximize retention:
          </p>
          <ul className="list-disc pl-6 text-muted-foreground space-y-2">
            <li><strong className="text-foreground">Concept:</strong> A clear, one-sentence definition.</li>
            <li><strong className="text-foreground">Deep Dive:</strong> Detailed explanation and nuances.</li>
            <li><strong className="text-foreground">Example:</strong> Code snippets, architectural diagrams, or scenarios.</li>
            <li><strong className="text-foreground">Related Concepts:</strong> Links to broaden understanding.</li>
          </ul>
        </section>

        <hr className="my-8 border-border" />

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Contributing</h2>
          <p className="text-muted-foreground leading-relaxed">
            ArchLab Flashcards is an open-source project. We welcome contributions to improve existing flashcards or add new ones. 
            Check out our <a href="https://github.com" className="text-primary hover:underline">GitHub repository</a> to get involved.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4">License</h2>
          <p className="text-muted-foreground leading-relaxed">
            MIT License
          </p>
        </section>
      </div>
    </Container>
  );
}
