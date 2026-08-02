import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface ContinueLearningButtonProps {
  href: string;
  label?: string;
  sublabel?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function ContinueLearningButton({
  href,
  label = 'Continue Learning',
  sublabel,
  className,
}: ContinueLearningButtonProps) {
  return (
    <Link href={href} className={cn('inline-block', className)}>
      <Button size="lg" className="w-full sm:w-auto px-6 py-3 gap-2 font-semibold shadow-glow">
        <Play className="w-4 h-4 fill-white" />
        <div className="flex flex-col text-left">
          <span>{label}</span>
          {sublabel && <span className="text-[10px] opacity-80 font-normal">{sublabel}</span>}
        </div>
        <ArrowRight className="w-4 h-4 ml-1" />
      </Button>
    </Link>
  );
}
