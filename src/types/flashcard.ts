/**
 * Extensible Flashcard Data Model.
 * Represents a single visual learning unit in ArchLab Flashcards.
 * Supports Markdown content in definitions, examples, takeaways, and Q&As.
 */
export interface Flashcard {
  /** Unique system identifier (e.g. "sql-window-functions-vs-group-by") */
  id: string;

  /** URL-safe slug */
  slug: string;

  /** Human-readable title */
  title: string;

  /** Primary category slug (e.g. "sql", "apache-spark") */
  category: string;

  /** Optional subcategory or topic grouping */
  subcategory?: string;

  /** Difficulty level */
  difficulty: Difficulty;

  /** Searchable tags */
  tags: string[];

  /** Estimated reading time (e.g. "2 min read") */
  readingTime: string;

  /** 1. Core Definition (120–180 words comprehensive explanation) */
  definition: string;

  /** 2. Why It Matters (raw text or structured bullet points) */
  whyItMatters: string;
  whyItMattersBullets?: string[];

  /** 3. Syntax / Command example */
  syntax?: CodeSnippet;

  /** 4. Concrete enterprise scenario or production example */
  realWorldExample?: string;

  /** 5. Architecture diagram reference, SVG, or Mermaid blueprint */
  diagram?: Diagram;

  /** 6. Best Practices (4–6 recommendations) */
  bestPractices?: string[];

  /** 7. Common Mistakes (4–6 common mistakes & explanations) */
  commonMistakes?: CommonMistake[];

  /** 8. Performance Considerations (Optimization & tuning tips) */
  performanceTips?: string[];

  /** 9. Interview Preparation (3-tiered Q&A: Beginner, Intermediate, Senior) */
  interviewQuestions?: InterviewQuestionTiered[];
  interviewQuestion?: InterviewQuestion;

  /** 10. Key Takeaways (6–8 concise points) */
  keyTakeaways: string[];

  /** 11. Related concepts / flashcard links (5–8 concepts) */
  relatedConcepts: RelatedConcept[];

  /** 12. External references & official documentation links */
  references?: FlashcardReference[];

  /** Extensible custom metadata */
  metadata?: Record<string, unknown>;

  /** Full raw or compiled Markdown/MDX content */
  content?: string;
}

/**
 * Lightweight Flashcard Metadata (used in grids, listings, and search index)
 */
export interface FlashcardMeta {
  id: string;
  slug: string;
  title: string;
  category: string;
  subcategory?: string;
  difficulty: Difficulty;
  tags: string[];
  readingTime: string;
  definition: string;
  whyItMatters?: string;
}

/** Knowledge level required */
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

/** Single Interview Q&A model */
export interface InterviewQuestion {
  question: string;
  answer: string;
  tips?: string;
  whyInterviewersAsk?: string;
  candidateMistakes?: string;
  followUpQuestions?: string[];
}

/** 3-Tiered Interview Question model (Beginner, Intermediate, Senior) */
export interface InterviewQuestionTiered {
  level: 'Beginner' | 'Intermediate' | 'Senior';
  question: string;
  answer: string;
  tips?: string;
  whyInterviewersAsk?: string;
  candidateMistakes?: string;
  followUpQuestions?: string[];
}

/** Common Mistake model */
export interface CommonMistake {
  mistake: string;
  whyIncorrect: string;
}

/** Architecture diagram model */
export interface Diagram {
  url?: string;
  alt?: string;
  caption?: string;
  type?: 'image' | 'svg' | 'mermaid' | 'ascii';
  code?: string;
  mermaid?: string;
}

/** Related concept model */
export interface RelatedConcept {
  id?: string;
  slug: string;
  title: string;
  category: string;
}

/** External reference link model */
export interface FlashcardReference {
  title: string;
  url: string;
  type?: 'docs' | 'paper' | 'article' | 'video' | 'github';
}

/** Legacy type aliases for backward compatibility */
export type ExternalLink = FlashcardReference;

export interface CodeSnippet {
  language: string;
  code: string;
  filename?: string;
  explanation?: string;
}

