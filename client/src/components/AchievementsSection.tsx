import { useEffect, useState, useRef } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Trophy, Award, Code, Shield, Medal } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trophy: Trophy,
  certificate: Award,
  code: Code,
  shield: Shield,
  medal: Medal,
};

export function AchievementsSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && visibleItems.length === 0) {
            portfolioData.achievements.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...prev, index]);
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-achievements"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase text-primary mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            ACHIEVEMENTS
          </h2>
          <div className="w-32 h-2 bg-primary" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            return (
              <Card
                key={achievement.id}
                className={`relative border-4 border-primary bg-card p-6 sm:p-8 hover-elevate group ${
                  visibleItems.includes(index) ? "animate-drop-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`card-achievement-${achievement.id}`}
              >
                <div className="absolute -top-3 -right-3 w-24 h-24 border-4 border-accent/50 rotate-45 group-hover:rotate-90 transition-transform duration-500" />

                <div className="relative">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 blur-xl" />
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-primary flex items-center justify-center border-4 border-primary-foreground group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold text-primary mb-2 text-center tracking-wider"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {achievement.title}
                  </h3>

                  <p className="text-sm sm:text-base text-center text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
