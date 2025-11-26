import { useEffect, useState, useRef } from "react";
import { portfolioData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [letterIndex, setLetterIndex] = useState(0);
  const [counters, setCounters] = useState({
    projects: 0,
    internships: 0,
    techStack: 0,
    dedication: 0,
  });
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  const stats = [
    { label: "MAJOR PROJECTS", value: 2, suffix: "+" },
    { label: "INTERNSHIPS", value: 2, suffix: "" },
    { label: "TECH STACK", value: 15, suffix: "+" },
    { label: "DEDICATION", value: 100, suffix: "%" },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const name = portfolioData.hero.name;
    if (letterIndex < name.length) {
      const timeout = setTimeout(() => {
        setLetterIndex(letterIndex + 1);
      }, 60);
      return () => clearTimeout(timeout);
    }
  }, [letterIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsVisible) {
          setStatsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [statsVisible]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounters({
        projects: Math.floor(stats[0].value * easeOut),
        internships: Math.floor(stats[1].value * easeOut),
        techStack: Math.floor(stats[2].value * easeOut),
        dedication: Math.floor(stats[3].value * easeOut),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounters({
          projects: stats[0].value,
          internships: stats[1].value,
          techStack: stats[2].value,
          dedication: stats[3].value,
        });
      }
    }, stepDuration);
  };

  const name = portfolioData.hero.name;
  const letters = name.split("");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background cyber-grid"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="absolute top-20 left-10 w-32 h-32 border-2 border-primary/20 rotate-12 hidden lg:block neon-glow-purple" />
      <div className="absolute bottom-20 right-16 w-48 h-48 border-2 border-accent/20 -rotate-12 hidden lg:block neon-glow-cyan" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 border-2 border-destructive/20 rotate-45 hidden md:block neon-glow-magenta" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-2 mb-8">
          <h1
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tight leading-none opacity-10"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {name}
          </h1>
          <h1
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tight leading-none opacity-30 -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-32"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {name}
          </h1>
          <h1
            className="glitch-text text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tight leading-none text-primary -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-32 neon-text-purple"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            data-text={name}
          >
            {letters.map((letter, index) => (
              <span
                key={index}
                className={`inline-block transition-all duration-200 ${
                  index < letterIndex
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                } ${letter === " " ? "mx-2 sm:mx-3" : ""}`}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        <div className="mb-6 sm:mb-8">
          <div className="inline-block px-4 sm:px-6 py-2 border border-primary/50 bg-primary/10 backdrop-blur-sm rounded-sm">
            <p className="text-sm sm:text-base md:text-lg font-mono text-primary tracking-widest">
              [ {portfolioData.hero.role} ]
            </p>
          </div>
        </div>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
          Building scalable, intelligent systems with unapologetic confidence.
        </p>

        <p className="text-sm sm:text-base text-primary/80 font-mono tracking-wider mb-8">
          Full-Stack Developer · BTech CS Engineer
        </p>

        <Button
          onClick={() =>
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
          }
          className="group px-8 py-6 text-lg font-bold tracking-wider border-2 border-primary bg-transparent hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          variant="outline"
          data-testid="button-explore"
        >
          VIEW MY WORK
          <ChevronDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
        </Button>

        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto mt-16 sm:mt-24"
        >
          <div
            className="border border-primary/30 bg-card/50 backdrop-blur-sm p-6 rounded-sm hover:border-primary/60 transition-all duration-300"
            data-testid="stat-projects"
          >
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary neon-text-purple">
              {counters.projects}+
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground font-mono tracking-wider mt-2">
              MAJOR PROJECTS
            </div>
          </div>

          <div
            className="border border-accent/30 bg-card/50 backdrop-blur-sm p-6 rounded-sm hover:border-accent/60 transition-all duration-300"
            data-testid="stat-internships"
          >
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-accent neon-text-cyan">
              {counters.internships}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground font-mono tracking-wider mt-2">
              INTERNSHIPS
            </div>
          </div>

          <div
            className="border border-primary/30 bg-card/50 backdrop-blur-sm p-6 rounded-sm hover:border-primary/60 transition-all duration-300"
            data-testid="stat-techstack"
          >
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary neon-text-purple">
              {counters.techStack}+
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground font-mono tracking-wider mt-2">
              TECH STACK
            </div>
          </div>

          <div
            className="border border-accent/30 bg-card/50 backdrop-blur-sm p-6 rounded-sm hover:border-accent/60 transition-all duration-300"
            data-testid="stat-dedication"
          >
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-accent neon-text-cyan">
              {counters.dedication}%
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground font-mono tracking-wider mt-2">
              DEDICATION
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none fixed w-6 h-6 border-2 border-accent rounded-full mix-blend-difference hidden lg:block"
        style={{
          left: `${mousePosition.x - 12}px`,
          top: `${mousePosition.y - 12}px`,
          transition: "all 0.08s ease-out",
          boxShadow: "0 0 10px hsl(var(--accent)), 0 0 20px hsl(var(--accent))",
        }}
      />
    </section>
  );
}
