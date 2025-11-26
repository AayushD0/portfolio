import { useState } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TechPlayground() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent, skillId: string) => {
    if (hoveredSkill === skillId) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const getSkillInteractionClass = (interactionType: string, isHovered: boolean) => {
    if (!isHovered) return "";
    
    switch (interactionType) {
      case "glitch":
        return "animate-glitch";
      case "particles":
        return "animate-pulse";
      default:
        return "";
    }
  };

  return (
    <section
      id="playground"
      className="relative py-24 sm:py-32 bg-card"
      data-testid="section-playground"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase text-primary mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            TECH PLAYGROUND
          </h2>
          <div className="w-32 h-2 bg-primary" />
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground">
            Hover over skills to trigger unique interactions
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {portfolioData.skills.map((skill, index) => (
            <Card
              key={skill.id}
              className={`relative border-4 border-primary bg-background p-6 cursor-pointer overflow-hidden group ${getSkillInteractionClass(
                skill.interactionType,
                hoveredSkill === skill.id
              )}`}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              onMouseMove={(e) => handleMouseMove(e, skill.id)}
              style={{ animationDelay: `${index * 50}ms` }}
              data-testid={`card-skill-${skill.id}`}
            >
              {skill.interactionType === "circles" && hoveredSkill === skill.id && (
                <>
                  <div className="absolute inset-0 animate-pulse-ring border-4 border-primary rounded-full" />
                  <div
                    className="absolute inset-0 animate-pulse-ring border-4 border-accent rounded-full"
                    style={{ animationDelay: "0.3s" }}
                  />
                </>
              )}

              {skill.interactionType === "magnetic" && hoveredSkill === skill.id && (
                <div
                  className="absolute w-4 h-4 bg-primary rounded-full transition-all duration-100 pointer-events-none"
                  style={{
                    left: `${mousePos.x}px`,
                    top: `${mousePos.y}px`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              )}

              {skill.interactionType === "particles" && hoveredSkill === skill.id && (
                <div className="absolute inset-0">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-accent rounded-full animate-float"
                      style={{
                        left: `${20 + i * 10}%`,
                        top: `${20 + (i % 3) * 20}%`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              )}

              {skill.interactionType === "pulse" && hoveredSkill === skill.id && (
                <>
                  <div className="absolute inset-0 bg-primary/20 animate-pulse" />
                  <div
                    className="absolute inset-0 bg-accent/20 animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  />
                </>
              )}

              <div className="relative z-10">
                <div className="mb-4">
                  <Badge className="bg-primary/20 text-primary text-xs border-2 border-primary px-2 py-1">
                    {skill.category}
                  </Badge>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 tracking-wider">
                  {skill.name}
                </h3>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm text-muted-foreground font-mono">
                    <span>PROFICIENCY</span>
                    <span className="text-primary font-bold">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted border-2 border-primary/30">
                    <div
                      className="h-full bg-primary transition-all duration-1000 group-hover:bg-accent"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-t-4 border-l-4 border-accent" />
            </Card>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-center text-sm font-mono">
          <div className="p-4 border-2 border-primary/30 bg-background">
            <div className="w-8 h-8 mx-auto mb-2 border-4 border-primary animate-pulse-ring" />
            <p className="text-xs text-muted-foreground">Circles</p>
          </div>
          <div className="p-4 border-2 border-primary/30 bg-background">
            <div className="w-8 h-8 mx-auto mb-2 bg-primary animate-glitch" />
            <p className="text-xs text-muted-foreground">Glitch</p>
          </div>
          <div className="p-4 border-2 border-primary/30 bg-background">
            <div className="w-8 h-8 mx-auto mb-2 bg-accent animate-float" />
            <p className="text-xs text-muted-foreground">Particles</p>
          </div>
          <div className="p-4 border-2 border-primary/30 bg-background">
            <div className="w-8 h-8 mx-auto mb-2 bg-primary rounded-full" />
            <p className="text-xs text-muted-foreground">Magnetic</p>
          </div>
          <div className="p-4 border-2 border-primary/30 bg-background col-span-2 sm:col-span-1">
            <div className="w-8 h-8 mx-auto mb-2 bg-primary animate-pulse" />
            <p className="text-xs text-muted-foreground">Pulse</p>
          </div>
        </div>
      </div>
    </section>
  );
}
