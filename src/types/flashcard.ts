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

  /** Clear 1–3 sentence core definition (supports Markdown) */
  definition: string;

  /** Real-world relevance and system impact (supports Markdown) */
  whyItMatters: string;

  /** Architecture diagram reference, SVG, or Mermaid diagram (supports Markdown) */
  diagram?: Diagram;

  /** Concrete enterprise scenario or production code example (supports Markdown) */
  realWorldExample?: string;

  /** Interview question & model answer (supports Markdown) */
  interviewQuestion: InterviewQuestion;

  /** 3–5 key takeaways (supports Markdown) */
  keyTakeaways: string[];

  /** Related concepts / flashcard links */
  relatedConcepts: RelatedConcept[];

  /** External references & documentation links */
  references?: FlashcardReference[];

  /** Extensible custom metadata (e.g., bookmarks, spaced repetition, AI tutor hints) */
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

/** Interview Q&A model */
export interface InterviewQuestion {
  question: string;
  answer: string;
}

/** Architecture diagram model */
export interface Diagram {
  url?: string;
  alt?: string;
  caption?: string;
  type?: 'image' | 'svg' | 'mermaid';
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
}
