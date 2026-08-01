/**
 * Category data model.
 * Represents a topic group (e.g., "Apache Spark", "Data Modeling").
 */
export interface Category {
  /** URL-safe identifier (e.g., "apache-spark") */
  slug: string;

  /** Human-readable display name */
  title: string;

  /** Brief description of the category */
  description: string;

  /** Lucide icon name (e.g., "database", "flame") */
  icon: string;

  /** Tailwind color class or CSS custom property for theming */
  color: string;

  /** Number of flashcards in this category */
  cardCount: number;
}
