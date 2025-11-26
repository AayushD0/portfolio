import { useRef } from "react";
import { portfolioData } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Briefcase } from "lucide-react";

export function InternshipsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative py-24 sm:py-32 bg-card"
      data-testid="section-internships"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase text-primary mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            EXPERIENCE TAPE
          </h2>
          <div className="w-32 h-2 bg-primary" />
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {portfolioData.internships.map((internship, index) => (
            <Card
              key={internship.id}
              className="flex-shrink-0 w-[85vw] sm:w-96 lg:w-[28rem] snap-center border-4 border-primary bg-background relative overflow-hidden hover-elevate group"
              style={{ animationDelay: `${index * 200}ms` }}
              data-testid={`card-internship-${internship.id}`}
            >
              <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-primary via-accent to-primary" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rotate-45" />

              <div className="p-6 sm:p-8">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1 text-xs font-bold tracking-wider border-2 border-primary-foreground">
                      INTERNSHIP
                    </Badge>
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-primary mb-2 tracking-wider"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {internship.company}
                  </h3>

                  <p className="text-lg sm:text-xl font-semibold text-foreground mb-4">
                    {internship.role}
                  </p>

                  <div className="flex flex-col gap-2 text-sm text-muted-foreground font-mono">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span>{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{internship.location}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-primary/30 pt-6">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">
                    Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {internship.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent mt-2 flex-shrink-0 group-hover:animate-pulse" />
                        <span className="text-sm text-foreground/90 leading-relaxed">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-accent via-primary to-accent" />
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground font-mono">
          <p>← Swipe to browse experience cards →</p>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
