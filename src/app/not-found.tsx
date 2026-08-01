import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container className="flex-1 flex flex-col items-center justify-center py-32 text-center animate-fade-in">
      <div className="text-9xl font-bold text-muted-foreground/30 select-none">404</div>
      <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-muted-foreground max-w-xl">
        Sorry, we couldn't find the page you're looking for. The flashcard or category might have been moved or doesn't exist.
      </p>
      <div className="mt-10 flex items-center justify-center gap-x-6">
        <Button asChild size="lg">
          <Link href="/">
            Back to Home
          </Link>
        </Button>
      </div>
    </Container>
  );
}
