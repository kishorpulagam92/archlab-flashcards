import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { learningPathsRegistry } from '@/config/learningPaths';
import { getAllFlashcards } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Core static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contribute`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/browse`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/categories`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];

  // Learning Paths, Modules, and Lessons
  const learningRoutes: MetadataRoute.Sitemap = [];

  Object.values(learningPathsRegistry).forEach((path) => {
    // Course Overview
    learningRoutes.push({
      url: `${baseUrl}/${path.technologySlug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    });

    path.modules.forEach((module) => {
      // Module Landing Page
      learningRoutes.push({
        url: `${baseUrl}/${path.technologySlug}/${module.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      });

      // Module Summary Page
      learningRoutes.push({
        url: `${baseUrl}/${path.technologySlug}/${module.slug}/summary`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });

      // Every Lesson Page
      module.lessons.forEach((lesson) => {
        learningRoutes.push({
          url: `${baseUrl}/${path.technologySlug}/${module.slug}/${lesson.slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: 0.85,
        });
      });
    });
  });

  // Flashcards by Category
  const allCards = getAllFlashcards();
  const flashcardRoutes: MetadataRoute.Sitemap = allCards.map((card) => ({
    url: `${baseUrl}/categories/${card.category}/${card.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...learningRoutes, ...flashcardRoutes];
}
