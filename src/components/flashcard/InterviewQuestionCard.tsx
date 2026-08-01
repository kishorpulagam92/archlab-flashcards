"use client";

import * as React from "react";
import { HelpCircle, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { InterviewQuestion } from "@/types";

interface InterviewQuestionCardProps {
  interviewQuestion: InterviewQuestion;
}

export function InterviewQuestionCard({ interviewQuestion }: InterviewQuestionCardProps) {
  const [showAnswer, setShowAnswer] = React.useState(false);

  if (!interviewQuestion || !interviewQuestion.question) return null;

  return (
    <section className="mb-12 animate-slide-up" aria-labelledby="interview-q-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="interview-q-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-accent" />
          <span>Interview Question &amp; Model Answer</span>
        </h2>
        <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-full">
          Interview Prep
        </span>
      </div>

      <Card className="p-6 md:p-8 bg-surface-1 border-border-hover space-y-6">
        {/* Question */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-accent uppercase tracking-wider">Question</div>
          <h3 className="text-lg md:text-xl font-bold text-foreground leading-snug">
            {interviewQuestion.question}
          </h3>
        </div>

        {/* Toggle Answer Button */}
        <div className="pt-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowAnswer(!showAnswer)}
            className="gap-2 font-medium bg-surface-2 text-foreground hover:bg-accent/15 hover:text-accent border border-border"
          >
            {showAnswer ? (
              <>
                <EyeOff className="w-4 h-4 text-accent" />
                <span>Hide Model Answer</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-accent" />
                <span>Reveal Model Answer</span>
              </>
            )}
          </Button>
        </div>

        {/* Revealed Answer Box */}
        {showAnswer && (
          <div className="p-5 md:p-6 rounded-xl bg-surface-0 border border-accent/30 space-y-3 animate-slide-down">
            <div className="flex items-center gap-2 text-xs font-bold text-beginner uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-beginner" />
              <span>Model Senior Engineer Answer</span>
            </div>
            <div className="text-base text-foreground leading-relaxed prose prose-invert max-w-none">
              <p>{interviewQuestion.answer}</p>
            </div>
          </div>
        )}
      </Card>
    </section>
  );
}
