'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Clock,
  Star,
  Briefcase,
  Lock,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Target,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  sqlCurriculum,
  type CurriculumModule,
  type CurriculumFlashcard,
  type CurriculumDifficulty,
  type QuizQuestion,
} from '@/config/curriculum';

/* ─────────────────────────────────────────────
   Difficulty pill helper
───────────────────────────────────────────── */
const difficultyConfig: Record<CurriculumDifficulty, { label: string; className: string; dot: string }> = {
  Beginner: {
    label: 'Beginner',
    className: 'bg-[oklch(0.72_0.19_155/0.15)] text-[oklch(0.72_0.19_155)] border-[oklch(0.72_0.19_155/0.30)]',
    dot: 'bg-[oklch(0.72_0.19_155)]',
  },
  Intermediate: {
    label: 'Intermediate',
    className: 'bg-[oklch(0.78_0.15_80/0.15)] text-[oklch(0.78_0.15_80)] border-[oklch(0.78_0.15_80/0.30)]',
    dot: 'bg-[oklch(0.78_0.15_80)]',
  },
  Advanced: {
    label: 'Advanced',
    className: 'bg-[oklch(0.68_0.20_25/0.15)] text-[oklch(0.68_0.20_25)] border-[oklch(0.68_0.20_25/0.30)]',
    dot: 'bg-[oklch(0.68_0.20_25)]',
  },
  Expert: {
    label: 'Expert',
    className: 'bg-[oklch(0.68_0.18_280/0.15)] text-[oklch(0.68_0.18_280)] border-[oklch(0.68_0.18_280/0.30)]',
    dot: 'bg-[oklch(0.68_0.18_280)]',
  },
};

function DifficultyPill({ difficulty }: { difficulty: CurriculumDifficulty }) {
  const cfg = difficultyConfig[difficulty];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border', cfg.className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />
      {cfg.label}
    </span>
  );
}

function StarRating({ value, max = 5, color = 'accent' }: { value: number; max?: number; color?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'w-3 h-3',
            i < value
              ? color === 'accent'
                ? 'fill-accent text-accent'
                : 'fill-[oklch(0.78_0.15_80)] text-[oklch(0.78_0.15_80)]'
              : 'fill-surface-3 text-surface-3'
          )}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Interactive Module Quiz Component
───────────────────────────────────────────── */
function ModuleQuizComponent({ quiz }: { quiz: CurriculumModule['quiz'] }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const score = calculateScore();
  const allAnswered = quiz.questions.every((q) => selectedAnswers[q.id] !== undefined);

  return (
    <div className="rounded-2xl border border-accent/20 bg-surface-0 overflow-hidden shadow-sm p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-accent/10 text-accent">
              <HelpCircle className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">Knowledge Assessment</span>
          </div>
          <h3 className="text-xl font-bold text-foreground">{quiz.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{quiz.description}</p>
        </div>

        {submitted && (
          <div className="flex items-center gap-3 bg-surface-1 px-4 py-2 rounded-xl border border-border">
            <Award className="w-5 h-5 text-accent" />
            <div>
              <span className="text-xs text-faint block leading-none">Your Score</span>
              <span className="text-lg font-extrabold text-foreground">
                {score} / {quiz.questions.length}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Questions list */}
      <div className="space-y-6">
        {quiz.questions.map((q, qIndex) => {
          const selected = selectedAnswers[q.id];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={q.id} className="p-5 rounded-xl bg-surface-1 border border-border space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/10 text-accent font-mono text-xs font-bold flex items-center justify-center flex-none mt-0.5">
                  Q{qIndex + 1}
                </span>
                <p className="text-sm font-semibold text-foreground leading-relaxed">{q.question}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2 pl-9">
                {q.options.map((opt, optIndex) => {
                  const isSelectedOption = selected === optIndex;
                  const isCorrectOption = optIndex === q.correctIndex;

                  let optionStyle = 'bg-surface-0 border-border text-muted-foreground hover:border-accent/40 hover:text-foreground';

                  if (submitted) {
                    if (isCorrectOption) {
                      optionStyle = 'bg-success/15 border-success text-foreground font-medium';
                    } else if (isSelectedOption && !isCorrect) {
                      optionStyle = 'bg-error/15 border-error text-foreground';
                    }
                  } else if (isSelectedOption) {
                    optionStyle = 'bg-accent/15 border-accent text-accent font-medium';
                  }

                  return (
                    <button
                      key={optIndex}
                      onClick={() => handleSelect(q.id, optIndex)}
                      disabled={submitted}
                      className={cn(
                        'w-full text-left px-4 py-2.5 rounded-lg text-sm border transition-all flex items-center justify-between',
                        optionStyle
                      )}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrectOption && <CheckCircle2 className="w-4 h-4 text-success flex-none" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation after submission */}
              {submitted && (
                <div className="ml-9 p-3 rounded-lg bg-surface-0 border border-border text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Explanation: </strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quiz Controls */}
      <div className="mt-8 flex items-center justify-between pt-6 border-t border-border">
        {!submitted ? (
          <button
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className={cn(
              'px-6 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2',
              allAnswered
                ? 'bg-accent text-white hover:bg-accent-hover shadow-glow'
                : 'bg-surface-2 text-faint cursor-not-allowed'
            )}
          >
            <Sparkles className="w-4 h-4" /> Submit Answers
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-surface-1 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Retake Quiz
          </button>
        )}

        {!submitted && !allAnswered && (
          <span className="text-xs text-faint">Answer all questions to submit</span>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Module Detail View Component
───────────────────────────────────────────── */
export function ModuleDetailView({ module }: { module: CurriculumModule }) {
  const prevModule = module.number > 1 ? sqlCurriculum.find((m) => m.number === module.number - 1) : null;
  const nextModule = module.number < 10 ? sqlCurriculum.find((m) => m.number === module.number + 1) : null;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-faint">
        <Link href="/curriculum" className="hover:text-accent transition-colors">
          SQL Curriculum
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium">Module {module.number}</span>
      </div>

      {/* Hero Header */}
      <div className="relative rounded-2xl border border-accent/20 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-6 sm:p-10 overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-xs flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              Module {module.number} of 10
            </span>
            <DifficultyPill difficulty={module.difficultyRange[0] || 'Beginner'} />
            <span className="text-xs text-faint flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {module.estimatedTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            {module.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">
            {module.description}
          </p>

          {/* Module Prerequisites info if applicable */}
          {module.prerequisiteModules.length > 0 && (
            <div className="pt-2 flex items-center gap-2 text-xs text-faint">
              <Lock className="w-3.5 h-3.5 text-accent" />
              <span>Recommended prerequisite: </span>
              {module.prerequisiteModules.map((pNum) => (
                <Link
                  key={pNum}
                  href={`/curriculum/modules/${pNum}`}
                  className="px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-foreground hover:border-accent/40 font-medium transition-colors"
                >
                  Module {pNum}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grid: Learning Objectives & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Objective Card */}
        <div className="p-6 rounded-2xl bg-surface-0 border border-border space-y-3">
          <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-wider">
            <Target className="w-4 h-4" /> Learning Objective
          </div>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {module.learningObjective}
          </p>
        </div>

        {/* Skills You Will Learn Card */}
        <div className="p-6 rounded-2xl bg-surface-0 border border-border space-y-3">
          <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Skills You Will Master
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {module.skillsGained.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-xs sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Enterprise Applications Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-surface-0 border border-border space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
          <Briefcase className="w-4 h-4" /> Enterprise Applications & Real-World Context
        </div>
        <h3 className="text-xl font-bold text-foreground">Where You Will Apply This in Production</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {module.enterpriseApplications.map((app, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-surface-1 border border-border/70 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent font-mono text-xs font-bold flex items-center justify-center">
                0{idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{app}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Flashcards Included in this Module */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider mb-1">
              <BookOpen className="w-4 h-4" /> Structured Lessons
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              {module.flashcards.length} Flashcards in Module {module.number}
            </h2>
          </div>
          <span className="text-xs text-faint">Study sequentially for optimal retention</span>
        </div>

        <div className="space-y-4">
          {module.flashcards.map((card) => (
            <div
              key={card.flashcardNumber}
              className="p-5 sm:p-6 rounded-2xl bg-surface-0 border border-border hover:border-accent/30 transition-all space-y-4 group"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <span className="flex-none w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 text-accent font-extrabold text-sm flex items-center justify-center mt-0.5">
                    {card.learningOrder}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-faint">{card.flashcardNumber}</span>
                      <DifficultyPill difficulty={card.difficulty} />
                      <span className="text-xs text-faint flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {card.estimatedReadingTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                      {card.improvedTitle}
                    </h3>
                  </div>
                </div>

                <Link
                  href={`/categories/sql/${card.slug}`}
                  className="flex-none px-4 py-2 rounded-xl bg-accent text-white font-medium text-xs hover:bg-accent-hover transition-all flex items-center gap-1.5 shadow-sm"
                >
                  Study Card <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Learning goal */}
              <p className="text-sm text-muted-foreground leading-relaxed pl-0 sm:pl-13">
                {card.learningGoal}
              </p>

              {/* Metrics & prerequisites */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border/60 text-xs">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-faint">Enterprise Importance:</span>
                    <StarRating value={card.enterpriseImportance} color="accent" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-faint">Interview Importance:</span>
                    <StarRating value={card.interviewImportance} color="warning" />
                  </div>
                </div>

                {card.prerequisiteFlashcards.length > 0 && (
                  <div className="flex items-center gap-1.5 text-faint">
                    <span>Requires: </span>
                    {card.prerequisiteFlashcards.map((p) => (
                      <span key={p} className="px-2 py-0.5 rounded bg-surface-2 text-foreground font-mono text-[11px]">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Module Summary Key Takeaways */}
      <div className="p-6 sm:p-8 rounded-2xl bg-surface-0 border border-border space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" /> Summary & Key Takeaways
        </div>
        <h3 className="text-xl font-bold text-foreground">What You Should Take Away From Module {module.number}</h3>
        <div className="space-y-3 pt-2">
          {module.summaryKeyTakeaways.map((takeaway, i) => (
            <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-1 border border-border/50">
              <CheckCircle2 className="w-4 h-4 text-accent flex-none mt-0.5" />
              <p className="text-sm text-muted-foreground leading-relaxed">{takeaway}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Module Quiz */}
      {module.quiz && <ModuleQuizComponent quiz={module.quiz} />}

      {/* Module Footer Navigation (Prev / Next) */}
      <div className="pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevModule ? (
          <Link
            href={`/curriculum/modules/${prevModule.number}`}
            className="p-5 rounded-2xl bg-surface-0 border border-border hover:border-accent/40 transition-all group flex items-center gap-4 text-left"
          >
            <ChevronLeft className="w-6 h-6 text-faint group-hover:text-accent transition-colors flex-none" />
            <div>
              <span className="text-xs text-faint uppercase font-semibold">Previous Module</span>
              <p className="text-sm font-bold text-foreground group-hover:text-accent transition-colors line-clamp-1">
                Module {prevModule.number}: {prevModule.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextModule && (
          <Link
            href={`/curriculum/modules/${nextModule.number}`}
            className="p-5 rounded-2xl bg-surface-0 border border-border hover:border-accent/40 transition-all group flex items-center justify-end gap-4 text-right sm:col-start-2"
          >
            <div>
              <span className="text-xs text-accent uppercase font-semibold">Next Recommended Module</span>
              <p className="text-sm font-bold text-foreground group-hover:text-accent transition-colors line-clamp-1">
                Module {nextModule.number}: {nextModule.title}
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-accent flex-none" />
          </Link>
        )}
      </div>
    </div>
  );
}
