import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Flashcard, FlashcardMeta, Difficulty, InterviewQuestion, InterviewQuestionTiered, Diagram, RelatedConcept, FlashcardReference } from '@/types';
import { categories } from '@/config/categories';

/** Content root directories (searches root /content/ and /src/content/flashcards/) */
const CONTENT_DIRS = [
  path.join(process.cwd(), 'content'),
  path.join(process.cwd(), 'src', 'content', 'flashcards'),
];

/**
 * Normalize category slug for directory lookups (e.g., 'apache-spark' -> 'spark').
 */
function normalizeCategorySlug(slug: string): string[] {
  if (slug === 'apache-spark' || slug === 'spark') {
    return ['spark', 'apache-spark'];
  }
  return [slug];
}

/**
 * Calculate reading time string from text content.
 */
function calculateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min read`;
}

/**
 * Get all flashcard metadata for a given category slug across all content directories.
 */
export function getFlashcardsByCategory(
  categorySlug: string
): FlashcardMeta[] {
  const normalizedSlugs = normalizeCategorySlug(categorySlug);
  const cardsMap = new Map<string, FlashcardMeta>();

  for (const baseDir of CONTENT_DIRS) {
    for (const slugCandidate of normalizedSlugs) {
      const categoryDir = path.join(baseDir, slugCandidate);

      if (fs.existsSync(categoryDir) && fs.statSync(categoryDir).isDirectory()) {
        const files = fs
          .readdirSync(categoryDir)
          .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'));

        for (const file of files) {
          const filePath = path.join(categoryDir, file);
          const raw = fs.readFileSync(filePath, 'utf-8');
          const { data, content } = matter(raw);
          const cardSlug = file.replace(/\.mdx?$/, '');
          const id = `${categorySlug}-${cardSlug}`;

          if (!cardsMap.has(cardSlug)) {
            const readingTime = data.readingTime ?? calculateReadingTime(content || data.definition || '');
            cardsMap.set(cardSlug, {
              id,
              slug: cardSlug,
              title: data.title ?? cardSlug,
              category: categorySlug,
              subcategory: data.subcategory,
              difficulty: (data.difficulty ?? 'beginner') as Difficulty,
              tags: data.tags ?? [],
              readingTime,
              definition: data.definition ?? '',
              whyItMatters: data.whyItMatters ?? data.why_it_matters ?? '',
            } satisfies FlashcardMeta);
          }
        }
      }
    }
  }

  return Array.from(cardsMap.values());
}

/**
 * Get a single flashcard's complete data model, MDX content, and frontmatter.
 */
export function getFlashcardContent(
  categorySlug: string,
  cardSlug: string
): { meta: FlashcardMeta; card: Flashcard; content: string } | null {
  const normalizedSlugs = normalizeCategorySlug(categorySlug);
  const extensions = ['.mdx', '.md'];

  for (const baseDir of CONTENT_DIRS) {
    for (const slugCandidate of normalizedSlugs) {
      for (const ext of extensions) {
        const filePath = path.join(baseDir, slugCandidate, cardSlug + ext);

        if (fs.existsSync(filePath)) {
          const raw = fs.readFileSync(filePath, 'utf-8');
          const { data, content } = matter(raw);
          const id = `${categorySlug}-${cardSlug}`;
          const readingTime = data.readingTime ?? calculateReadingTime(content || data.definition || '');

          const meta: FlashcardMeta = {
            id,
            slug: cardSlug,
            title: data.title ?? cardSlug,
            category: categorySlug,
            subcategory: data.subcategory,
            difficulty: (data.difficulty ?? 'beginner') as Difficulty,
            tags: data.tags ?? [],
            readingTime,
            definition: data.definition ?? '',
            whyItMatters: data.whyItMatters ?? data.why_it_matters ?? '',
          };

          const interviewQuestion: InterviewQuestion = {
            question: data.interviewQuestion?.question ?? data.interview_question?.question ?? 'Key technical concept scenario',
            answer: data.interviewQuestion?.answer ?? data.interview_question?.answer ?? 'Comprehensive model answer',
            tips: data.interviewQuestion?.tips ?? data.interview_question?.tips,
            whyInterviewersAsk: data.interviewQuestion?.whyInterviewersAsk ?? data.interview_question?.why_interviewers_ask,
            candidateMistakes: data.interviewQuestion?.candidateMistakes ?? data.interview_question?.candidate_mistakes,
            followUpQuestions: data.interviewQuestion?.followUpQuestions ?? data.interview_question?.follow_up_questions,
          };

          const rawQuestions = data.interviewQuestions ?? data.interview_questions ?? [interviewQuestion];
          const interviewQuestions: InterviewQuestionTiered[] = rawQuestions.map((q: Record<string, unknown>) => ({
            level: (q.level as 'Beginner' | 'Intermediate' | 'Senior') ?? 'Intermediate',
            question: (q.question as string) ?? '',
            answer: (q.answer as string) ?? '',
            tips: (q.tips as string) ?? undefined,
            whyInterviewersAsk: (q.whyInterviewersAsk ?? q.why_interviewers_ask) as string ?? undefined,
            candidateMistakes: (q.candidateMistakes ?? q.candidate_mistakes) as string ?? undefined,
            followUpQuestions: (q.followUpQuestions ?? q.follow_up_questions) as string[] ?? undefined,
          }));

          const diagram: Diagram | undefined = data.diagram ? {
            url: data.diagram.url,
            alt: data.diagram.alt ?? meta.title,
            caption: data.diagram.caption,
            type: data.diagram.type ?? 'svg',
            code: data.diagram.code,
            mermaid: data.diagram.mermaid,
          } : undefined;

          const relatedConcepts: RelatedConcept[] = (data.relatedConcepts ?? data.related_concepts ?? []).map((rc: string | RelatedConcept) => {
            if (typeof rc === 'string') {
              return { slug: rc, title: rc.replace(/-/g, ' '), category: categorySlug };
            }
            return rc;
          });

          const references: FlashcardReference[] = data.references ?? data.further_reading ?? [];

          const card: Flashcard = {
            id,
            slug: cardSlug,
            title: meta.title,
            category: categorySlug,
            subcategory: data.subcategory,
            difficulty: meta.difficulty,
            tags: meta.tags,
            readingTime,
            definition: meta.definition,
            whyItMatters: meta.whyItMatters ?? '',
            whyItMattersBullets: data.whyItMattersBullets ?? data.why_it_matters_bullets ?? [],
            syntax: data.syntax,
            diagram,
            realWorldExample: data.realWorldExample ?? data.real_world_example ?? '',
            bestPractices: data.bestPractices ?? data.best_practices ?? [],
            commonMistakes: data.commonMistakes ?? data.common_mistakes ?? [],
            performanceTips: data.performanceTips ?? data.performance_tips ?? [],
            interviewQuestions,
            interviewQuestion,
            keyTakeaways: data.keyTakeaways ?? data.key_takeaways ?? [],
            relatedConcepts,
            references,
            metadata: data.metadata ?? {},
            content,
          };

          return { meta, card, content };
        }
      }
    }
  }

  return null;
}

/**
 * Get all flashcard metadata across all categories.
 */
export function getAllFlashcards(): FlashcardMeta[] {
  const allCardsMap = new Map<string, FlashcardMeta>();

  for (const cat of categories) {
    const cards = getFlashcardsByCategory(cat.slug);
    for (const card of cards) {
      if (!allCardsMap.has(card.id)) {
        allCardsMap.set(card.id, card);
      }
    }
  }

  return Array.from(allCardsMap.values());
}

/**
 * Get all category slugs that have at least one flashcard.
 */
export function getCategorySlugsWithContent(): string[] {
  return categories
    .map((cat) => cat.slug)
    .filter((slug) => {
      const cards = getFlashcardsByCategory(slug);
      return cards.length > 0;
    });
}

/**
 * Get all categories with dynamic card counts computed from existing MDX files.
 */
export function getAllCategoriesWithCounts() {
  return categories.map((cat) => {
    const cards = getFlashcardsByCategory(cat.slug);
    return {
      ...cat,
      cardCount: cards.length,
    };
  });
}

/**
 * Get total flashcard count across all categories.
 */
export function getTotalCardCount(): number {
  return getAllFlashcards().length;
}

/**
 * Get previous and next flashcards for pagination.
 */
export function getAdjacentFlashcards(
  categorySlug: string,
  cardSlug: string
): { previousCard: FlashcardMeta | null; nextCard: FlashcardMeta | null } {
  const categoryCards = getFlashcardsByCategory(categorySlug);
  const currentIndex = categoryCards.findIndex((c) => c.slug === cardSlug);

  if (currentIndex !== -1) {
    const previousCard = currentIndex > 0 ? categoryCards[currentIndex - 1] : null;
    const nextCard = currentIndex < categoryCards.length - 1 ? categoryCards[currentIndex + 1] : null;
    return { previousCard, nextCard };
  }

  const all = getAllFlashcards();
  const allIndex = all.findIndex((c) => (c.category === categorySlug || normalizeCategorySlug(c.category).includes(categorySlug)) && c.slug === cardSlug);
  if (allIndex === -1) return { previousCard: null, nextCard: null };

  return {
    previousCard: allIndex > 0 ? all[allIndex - 1] : null,
    nextCard: allIndex < all.length - 1 ? all[allIndex + 1] : null,
  };
}

/**
 * Generate static params for all flashcard pages automatically.
 * Scans /content/category/*.mdx dynamically.
 */
export function getFlashcardStaticParams(): {
  slug: string;
  cardSlug: string;
}[] {
  const paramsMap = new Set<string>();
  const results: { slug: string; cardSlug: string }[] = [];

  for (const cat of categories) {
    const cards = getFlashcardsByCategory(cat.slug);
    for (const card of cards) {
      const key = `${cat.slug}:${card.slug}`;
      if (!paramsMap.has(key)) {
        paramsMap.add(key);
        results.push({
          slug: cat.slug,
          cardSlug: card.slug,
        });
      }
    }
  }

  return results;
}
