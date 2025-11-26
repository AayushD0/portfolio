import { useState } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Category = "all" | "Languages" | "Frameworks" | "AI/ML" | "Cloud" | "Backend" | "Frontend" | "Database";

const categories: Category[] = ["all", "Languages", "Frameworks", "AI/ML", "Cloud", "Backend", "Frontend", "Database"];

const additionalTools = [
  "Git", "REST APIs", "Bash Scripting", "Linux", "WebSockets", "NumPy", "Pandas", "Streamlit"
];

export function TechPlayground() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const handleMouseMove = (e: React.MouseEvent, skillId: string) => {
    if (hoveredSkill === skillId) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const filteredSkills = activeCategory === "all" 
    ? portfolioData.skills 
    : portfolioData.skills.filter(skill => skill.category === activeCategory);

  const getSkillInteractionClass = (interactionType: string, isHovered: boolean) => {
    if (!isHovered) return "";
    
    switch (interactionType) {
      case "glitch":
        return "animate-pulse";
      case "particles":
        return "animate-pulse";
      default:
        return "";
    }
  };

  return (
    <section
      id="playground"
      className="relative py-24 sm:py-32 bg-card/50"
      data-testid="section-playground"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // TECH PLAYGROUND
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Interactive arsenal of technologies — hover & click to engage
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={`text-xs font-mono transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-primary text-primary-foreground border-primary" 
                  : "border-primary/30 text-muted-foreground hover:border-primary hover:text-primary"
              }`}
              data-testid={`button-category-${category}`}
            >
              {category === "all" ? "All" : category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredSkills.map((skill, index) => (
            <Card
              key={skill.id}
              className={`relative border border-primary/30 bg-card/80 backdrop-blur-sm p-4 sm:p-5 cursor-pointer overflow-hidden group hover:border-primary transition-all duration-300 rounded-sm ${getSkillInteractionClass(
                skill.interactionType,
                hoveredSkill === skill.id
              )}`}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              onMouseMove={(e) => handleMouseMove(e, skill.id)}
              style={{ animationDelay: `${index * 30}ms` }}
              data-testid={`card-skill-${skill.id}`}
            >
              {skill.interactionType === "circles" && hoveredSkill === skill.id && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-2 border border-primary/50 rounded-full animate-ping" />
                </div>
              )}

              {skill.interactionType === "magnetic" && hoveredSkill === skill.id && (
                <div
                  className="absolute w-3 h-3 bg-accent rounded-full transition-all duration-75 pointer-events-none opacity-60"
                  style={{
                    left: `${mousePos.x}px`,
                    top: `${mousePos.y}px`,
                    transform: "translate(-50%, -50%)",
                    boxShadow: "0 0 10px hsl(var(--accent)), 0 0 20px hsl(var(--accent))",
                  }}
                />
              )}

              {skill.interactionType === "particles" && hoveredSkill === skill.id && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-accent rounded-full animate-float"
                      style={{
                        left: `${15 + i * 18}%`,
                        top: `${15 + (i % 3) * 25}%`,
                        animationDelay: `${i * 0.1}s`,
                        opacity: 0.6,
                      }}
                    />
                  ))}
                </div>
              )}

              {skill.interactionType === "pulse" && hoveredSkill === skill.id && (
                <div className="absolute inset-0 bg-primary/10 animate-pulse pointer-events-none" />
              )}

              {skill.interactionType === "glitch" && hoveredSkill === skill.id && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 bg-accent/10" style={{ clipPath: 'inset(40% 0 50% 0)' }} />
                  <div className="absolute inset-0 bg-destructive/10" style={{ clipPath: 'inset(60% 0 30% 0)', transform: 'translateX(2px)' }} />
                </div>
              )}

              <div className="relative z-10 text-center">
                <h3 className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors">
                  {skill.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-mono text-primary/60 uppercase tracking-wider mb-4">
            ### Additional Arsenal
          </h3>
          <div className="flex flex-wrap gap-2">
            {additionalTools.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="border-primary/20 text-muted-foreground text-xs hover:border-primary/50 hover:text-primary transition-colors"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
