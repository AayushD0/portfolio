import { useState } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InternshipsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const internships = portfolioData.internships;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? internships.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === internships.length - 1 ? 0 : prev + 1));
  };

  const currentInternship = internships[currentIndex];

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-internships"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // EXPERIENCE
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Real-world impact across leading tech companies
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="border-primary/30 hover:border-primary hover:bg-primary/10"
              data-testid="button-prev-internship"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <span className="text-sm font-mono text-muted-foreground">
              {currentIndex + 1} / {internships.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="border-primary/30 hover:border-primary hover:bg-primary/10"
              data-testid="button-next-internship"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <Card
          className="border border-primary/30 bg-card/50 backdrop-blur-sm rounded-sm overflow-hidden"
          data-testid={`card-internship-${currentInternship.id}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-8 sm:p-10 lg:p-12 border-r border-primary/20">
              <Badge className="bg-primary/90 text-primary-foreground text-xs font-mono mb-6">
                INTERNSHIP #{currentIndex + 1}
              </Badge>

              <h3
                className="text-3xl sm:text-4xl font-bold text-foreground mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {currentInternship.company}
              </h3>

              <p className="text-lg sm:text-xl text-primary mb-4">
                {currentInternship.role}
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-mono mb-8">
                <span>{currentInternship.duration}</span>
                <span className="text-primary/50">•</span>
                <span>{currentInternship.location}</span>
              </div>

              <div className="space-y-4">
                {currentInternship.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-accent font-mono text-sm">{String(idx + 1).padStart(2, '0')}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {achievement}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 sm:p-10 lg:p-12 bg-primary/5">
              <h4 className="text-sm font-mono text-primary/60 uppercase tracking-wider mb-6">
                Impact Metric
              </h4>
              <div className="text-4xl sm:text-5xl font-bold text-accent neon-text-cyan mb-4">
                {currentInternship.id === "startup-intern" ? "~30%" : "~25%"}
              </div>
              <p className="text-muted-foreground text-sm">
                {currentInternship.id === "startup-intern" 
                  ? "increase in patient engagement" 
                  : "improvement in system efficiency"}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
