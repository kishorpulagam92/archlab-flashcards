import { Hero } from '@/components/home/Hero';
import { StatsBar } from '@/components/home/StatsBar';
import { WhyArchLabSection } from '@/components/home/WhyArchLabSection';
import { LearningPathsSection } from '@/components/home/LearningPathsSection';
import {
  HomeBlueprintsSection,
  HomeInterviewSection,
  HomeOpenSourceSection,
  HomeRoadmapSection,
  HomeContributingSection,
} from '@/components/home/HomeExtraSections';

export default function HomePage() {
  return (
    <div className="flex flex-col animate-fade-in">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Statistics */}
      <StatsBar />

      {/* 3. Why ArchLab */}
      <WhyArchLabSection />

      {/* 4. Featured Learning Paths */}
      <LearningPathsSection />

      {/* 5. Architecture Blueprints */}
      <HomeBlueprintsSection />

      {/* 6. Interview Preparation */}
      <HomeInterviewSection />

      {/* 7. Open Source Philosophy */}
      <HomeOpenSourceSection />

      {/* 8. Roadmap */}
      <HomeRoadmapSection />

      {/* 9. Community & Contributing */}
      <HomeContributingSection />
    </div>
  );
}
