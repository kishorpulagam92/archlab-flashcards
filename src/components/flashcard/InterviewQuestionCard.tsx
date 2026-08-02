"use client";

import * as React from "react";
import { HelpCircle, Eye, EyeOff, CheckCircle2, Target, AlertCircle, ArrowRight, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { InterviewQuestion, InterviewQuestionTiered } from "@/types";

interface InterviewQuestionCardProps {
  interviewQuestions?: InterviewQuestionTiered[];
  interviewQuestion?: InterviewQuestion;
}

export function InterviewQuestionCard({ interviewQuestions, interviewQuestion }: InterviewQuestionCardProps) {
  const [openIndexes, setOpenIndexes] = React.useState<Record<number, boolean>>({});

  const questionsToRender: InterviewQuestionTiered[] = React.useMemo(() => {
    if (interviewQuestions && interviewQuestions.length > 0) {
      return interviewQuestions;
    }
    if (interviewQuestion && interviewQuestion.question) {
      return [{
        level: 'Intermediate' as const,
        question: interviewQuestion.question,
        answer: interviewQuestion.answer,
        tips: interviewQuestion.tips,
        whyInterviewersAsk: interviewQuestion.whyInterviewersAsk,
        candidateMistakes: interviewQuestion.candidateMistakes,
        followUpQuestions: interviewQuestion.followUpQuestions,
      }];
    }
    return [];
  }, [interviewQuestions, interviewQuestion]);

  if (questionsToRender.length === 0) return null;

  const toggleAnswer = (index: number) => {
    setOpenIndexes((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const getBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'text-beginner bg-beginner/10 border-beginner/30';
      case 'intermediate':
        return 'text-warning bg-warning/10 border-warning/30';
      case 'senior':
      case 'senior / scenario based':
      case 'senior / scenario':
        return 'text-accent bg-accent/10 border-accent/30';
      default:
        return 'text-accent bg-accent/10 border-accent/30';
    }
  };

  return (
    <section id="interview-qa" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="interview-q-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="interview-q-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-accent" />
          <span>Interview Preparation ({questionsToRender.length} Tiered Questions)</span>
        </h2>
        <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-full">
          Beginner / Intermediate / Senior
        </span>
      </div>

      <div className="space-y-6">
        {questionsToRender.map((q, idx) => {
          const isOpen = !!openIndexes[idx];
          return (
            <Card key={idx} className="p-6 md:p-8 bg-surface-1 border-border-hover space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${getBadgeColor(q.level)}`}>
                  Question {idx + 1}: {q.level} Level
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg md:text-xl font-bold text-foreground leading-snug">
                  {q.question}
                </h3>
              </div>

              {q.whyInterviewersAsk && (
                <div className="p-3.5 rounded-lg bg-surface-0/60 border border-border/80 text-xs md:text-sm text-muted-foreground flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-accent">Why Interviewers Ask This: </span>
                    {q.whyInterviewersAsk}
                  </div>
                </div>
              )}

              <div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleAnswer(idx)}
                  className="gap-2 font-medium bg-surface-2 text-foreground hover:bg-accent/15 hover:text-accent border border-border"
                >
                  {isOpen ? (
                    <>
                      <EyeOff className="w-4 h-4 text-accent" />
                      <span>Hide Model Answer &amp; Communication Guide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 text-accent" />
                      <span>Reveal Model Answer &amp; Communication Guide</span>
                    </>
                  )}
                </Button>
              </div>

              {isOpen && (
                <div className="p-5 md:p-6 rounded-xl bg-surface-0 border border-accent/30 space-y-5 animate-slide-down">
                  {/* Model Answer */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-beginner uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4 text-beginner" />
                      <span>Model Answer &amp; Communication Strategy (150–250 words)</span>
                    </div>
                    <div className="text-sm md:text-base text-foreground leading-relaxed whitespace-pre-line prose prose-invert max-w-none">
                      {q.answer}
                    </div>
                  </div>

                  {/* Common Candidate Mistakes */}
                  {q.candidateMistakes && (
                    <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 text-xs md:text-sm text-foreground space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-warning uppercase tracking-wider text-xs">
                        <AlertCircle className="w-4 h-4 text-warning" />
                        <span>Common Candidate Mistakes to Avoid</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{q.candidateMistakes}</p>
                    </div>
                  )}

                  {/* Follow-Up Questions */}
                  {q.followUpQuestions && q.followUpQuestions.length > 0 && (
                    <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider">
                        <ArrowRight className="w-4 h-4 text-accent" />
                        <span>Likely Follow-Up Questions</span>
                      </div>
                      <ul className="space-y-1.5 text-xs md:text-sm text-muted-foreground">
                        {q.followUpQuestions.map((fq, fidx) => (
                          <li key={fidx} className="flex items-start gap-2">
                            <span className="text-accent font-bold">•</span>
                            <span>{fq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Interviewer Pro Tip */}
                  {q.tips && (
                    <div className="p-3.5 rounded-lg bg-surface-1 border border-border text-xs md:text-sm text-muted-foreground flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Interviewer Pro Tip: </span>
                        {q.tips}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
