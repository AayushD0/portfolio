import { useState } from "react";
import { portfolioData } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { X, ExternalLink } from "lucide-react";
import powerMateImg from "@assets/generated_images/power_mate_ml_dashboard.png";
import insurezyImg from "@assets/generated_images/insurezy_healthcare_dashboard.png";

const projectImages: Record<string, string> = {
  "power_mate_ml_dashboard.png": powerMateImg,
  "insurezy_healthcare_dashboard.png": insurezyImg,
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const project = selectedProject
    ? portfolioData.projects.find((p) => p.id === selectedProject)
    : null;

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-projects"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase text-primary mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            FEATURED WORK
          </h2>
          <div className="w-32 h-2 bg-primary" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {portfolioData.projects.map((project, index) => (
            <Card
              key={project.id}
              className={`group relative overflow-hidden border-4 border-primary cursor-pointer transition-all duration-500 hover:scale-[1.02] hover-elevate ${
                project.isLarge ? "lg:col-span-2" : ""
              }`}
              onClick={() => setSelectedProject(project.id)}
              style={{ animationDelay: `${index * 200}ms` }}
              data-testid={`card-project-${project.id}`}
            >
              <div className="relative aspect-video overflow-hidden bg-card">
                <img
                  src={projectImages[project.image]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity" />
                
                <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
                <div className="absolute bottom-0 right-0 w-2 h-full bg-accent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-primary tracking-wider"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-foreground/90 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-2 border-primary bg-primary/20 text-primary text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 4 && (
                    <Badge variant="outline" className="border-2 border-accent text-xs">
                      +{project.techStack.length - 4}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-8 h-8 text-primary" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {project && (
        <div
          className="fixed inset-0 z-50 bg-background/98 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setSelectedProject(null)}
          data-testid="modal-project"
        >
          <Card
            className="relative max-w-5xl w-full max-h-[90vh] overflow-y-auto border-4 border-primary"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-primary text-primary-foreground hover-elevate active-elevate-2 border-2 border-primary-foreground"
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="aspect-video relative overflow-hidden">
              <img
                src={projectImages[project.image]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
            </div>

            <div className="p-6 sm:p-8 lg:p-12">
              <h3
                className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-primary tracking-wider"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {project.title}
              </h3>

              <p className="text-lg sm:text-xl text-foreground/90 mb-8 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-8">
                <h4 className="text-xl sm:text-2xl font-bold mb-4 text-primary uppercase tracking-wider">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      className="border-2 border-primary bg-primary/20 text-primary px-4 py-2 text-sm"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl font-bold mb-4 text-primary uppercase tracking-wider">
                  Key Features
                </h4>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-foreground/90"
                    >
                      <div className="w-2 h-2 bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )}
    </section>
  );
}
