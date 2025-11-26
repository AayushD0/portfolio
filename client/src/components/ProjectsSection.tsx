import { useState } from "react";
import { portfolioData } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { X, ExternalLink, ArrowRight } from "lucide-react";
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
      id="projects"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-projects"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // PROJECTS
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Production-ready systems that solve real problems
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {portfolioData.projects.map((project, index) => (
            <Card
              key={project.id}
              className={`group relative overflow-hidden border border-primary/30 bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-primary/80 hover:shadow-lg hover:shadow-primary/20 rounded-sm ${
                project.isLarge ? "lg:col-span-2" : ""
              }`}
              onClick={() => setSelectedProject(project.id)}
              style={{ animationDelay: `${index * 200}ms` }}
              data-testid={`card-project-${project.id}`}
            >
              <div className="absolute top-4 left-4 z-10">
                <Badge className="bg-primary/90 text-primary-foreground text-xs font-mono">
                  AI/ML
                </Badge>
              </div>

              <div className="relative aspect-video overflow-hidden">
                <img
                  src={projectImages[project.image]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  className="text-2xl sm:text-3xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-primary font-mono uppercase tracking-wider mb-4">
                  {project.id === "power-mate" 
                    ? "ML-POWERED ENERGY FORECASTING SYSTEM" 
                    : "AI-ENHANCED HEALTHCARE PLATFORM"}
                </p>
                <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-primary/30 text-primary/80 text-xs hover:border-primary hover:text-primary transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 5 && (
                    <Badge variant="outline" className="border-accent/30 text-accent text-xs">
                      +{project.techStack.length - 5} more
                    </Badge>
                  )}
                </div>
                <div className="flex items-center text-primary group-hover:text-accent transition-colors">
                  <span className="text-sm font-mono">View Details</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {project && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedProject(null)}
          data-testid="modal-project"
        >
          <Card
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-primary/50 bg-card rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-card border border-primary/30 text-foreground hover:text-primary hover:border-primary transition-colors rounded-sm"
              data-testid="button-close-modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video relative overflow-hidden">
              <img
                src={projectImages[project.image]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <Badge className="bg-primary/90 text-primary-foreground text-xs font-mono mb-4">
                AI/ML
              </Badge>
              <h3
                className="text-3xl sm:text-4xl font-bold mb-2 text-foreground"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {project.title}
              </h3>
              <p className="text-sm text-primary font-mono uppercase tracking-wider mb-6">
                {project.id === "power-mate" 
                  ? "ML-POWERED ENERGY FORECASTING SYSTEM" 
                  : "AI-ENHANCED HEALTHCARE PLATFORM"}
              </p>

              <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-8">
                <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">
                  // TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-primary/30 text-primary text-sm"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">
                  // KEY FEATURES
                </h4>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="text-accent font-mono text-sm">{String(index + 1).padStart(2, '0')}</span>
                      <span className="text-sm">{feature}</span>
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
