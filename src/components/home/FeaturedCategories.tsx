import Link from "next/link";
import {
  Database,
  Flame,
  Boxes,
  Warehouse,
  Zap,
  Radio,
  Snowflake,
  Wind,
  Brain,
  Shield,
  Layers,
  Workflow,
  Activity,
  Folder,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Category } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/layout";
import { getFeaturedCategoriesSlugs } from "@/config/categories";

/** Map category icon names to lucide-react components */
const iconMap: Record<string, LucideIcon> = {
  database: Database,
  flame: Flame,
  boxes: Boxes,
  warehouse: Warehouse,
  zap: Zap,
  radio: Radio,
  snowflake: Snowflake,
  wind: Wind,
  brain: Brain,
  shield: Shield,
  layers: Layers,
  workflow: Workflow,
  activity: Activity,
  folder: Folder,
};

interface FeaturedCategoriesProps {
  categories: Category[];
}

export function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  if (!categories || categories.length === 0) return null;

  // Filter and order by the 9 featured categories requested for the Home page
  const featuredSlugs = getFeaturedCategoriesSlugs();
  const featuredCategories = featuredSlugs
    .map((slug) => categories.find((cat) => cat.slug === slug))
    .filter((cat): cat is Category => cat !== undefined);

  const displayList = featuredCategories.length > 0 ? featuredCategories : categories;

  return (
    <section className="py-16 md:py-24 bg-background">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              Explore Domains
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Featured Categories
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Master enterprise data architectures, streaming systems, distributed frameworks, and AI.
            </p>
          </div>
          <Link 
            href="/categories" 
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group"
          >
            <span>View all categories</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayList.map((category, i) => {
            const Icon = iconMap[category.icon] ?? Folder;
            
            return (
              <Link 
                key={category.slug} 
                href={`/categories/${category.slug}`}
                className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
              >
                <Card 
                  hover 
                  className="h-full flex flex-col relative overflow-hidden bg-surface-1/60 border-border hover:border-accent/40 animate-slide-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  {/* Top accent border */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 transition-opacity opacity-70 group-hover:opacity-100"
                    style={{ backgroundColor: category.color || "var(--color-accent)" }}
                  />
                  
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3.5">
                        <div 
                          className="p-2.5 rounded-lg text-foreground flex-shrink-0"
                          style={{ backgroundColor: `color-mix(in oklch, ${category.color || "var(--color-accent)"} 15%, transparent)` }}
                        >
                          <Icon className="h-6 w-6" style={{ color: category.color || "var(--color-accent)" }} />
                        </div>
                        <CardTitle className="text-xl font-bold group-hover:text-accent transition-colors">
                          {category.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-border/40">
                      <div className="inline-flex items-center text-xs font-semibold text-faint bg-surface-2 px-2.5 py-1 rounded-full">
                        {category.cardCount > 0 ? `${category.cardCount} ${category.cardCount === 1 ? 'card' : 'cards'}` : 'Flashcards available'}
                      </div>
                      <span className="text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore &rarr;
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
