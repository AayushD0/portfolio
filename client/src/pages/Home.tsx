import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { InternshipsSection } from "@/components/InternshipsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { TechPlayground } from "@/components/TechPlayground";
import { ThoughtsSection } from "@/components/ThoughtsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ManifestoSection />
      <ProjectsSection />
      <InternshipsSection />
      <AchievementsSection />
      <TechPlayground />
      <ThoughtsSection />
      <ContactSection />
    </div>
  );
}
