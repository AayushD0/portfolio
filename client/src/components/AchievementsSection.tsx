import { useEffect, useState, useRef } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Code, Shield, Medal } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trophy: Trophy,
  certificate: Award,
  code: Code,
  shield: Shield,
  medal: Medal,
};

const categoryLabels: Record<string, string> = {
  trophy: "COMPETITION",
  certificate: "CERTIFICATION",
  code: "SKILL",
  shield: "RESEARCH",
  medal: "AWARD",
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
              }, index * 120);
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
      className="relative py-24 sm:py-32 bg-card/50"
      data-testid="section-achievements"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // ACHIEVEMENTS
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Recognition and continuous growth
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {portfolioData.achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            const category = categoryLabels[achievement.icon] || "ACHIEVEMENT";
            return (
              <Card
                key={achievement.id}
                className={`relative border border-primary/30 bg-card/80 backdrop-blur-sm p-6 hover:border-primary/60 transition-all duration-500 rounded-sm group ${
                  visibleItems.includes(index) 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-8"
                }`}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  transitionDelay: `${index * 50}ms`
                }}
                data-testid={`card-achievement-${achievement.id}`}
              >
                <Badge className="absolute top-4 left-4 bg-primary/20 text-primary text-xs font-mono border-0">
                  {category}
                </Badge>

                <div className="pt-8">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2 text-center group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>

                  <p className="text-xs text-muted-foreground text-center leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground font-mono">
            Continuously learning and pushing boundaries in AI, Full-Stack Development, and Cloud Technologies
          </p>
        </div>
      </div>
    </section>
  );
}
