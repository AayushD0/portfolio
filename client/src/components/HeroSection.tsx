import { useEffect, useState } from "react";
import { portfolioData } from "@shared/schema";

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [letterIndex, setLetterIndex] = useState(0);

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
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [letterIndex]);

  const name = portfolioData.hero.name;
  const letters = name.split("");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 48%, hsl(var(--primary)) 49%, hsl(var(--primary)) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, hsl(var(--primary)) 49%, hsl(var(--primary)) 51%, transparent 52%)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute top-20 left-10 w-32 h-32 border-8 border-primary/30 rotate-12 hidden lg:block" />
      <div className="absolute bottom-20 right-16 w-48 h-48 border-8 border-accent/30 -rotate-12 hidden lg:block" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 border-8 border-primary/20 rotate-45 hidden md:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 sm:mb-8">
          <div className="inline-block px-4 sm:px-6 py-2 border-4 border-accent bg-accent/10 backdrop-blur-sm">
            <p className="text-xs sm:text-sm md:text-base font-mono text-accent-foreground tracking-widest uppercase">
              {portfolioData.hero.role}
            </p>
          </div>
        </div>

        <h1 className="relative mb-8 sm:mb-12">
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider leading-none">
            {letters.map((letter, index) => (
              <span
                key={index}
                className={`inline-block transition-all duration-300 ${
                  index < letterIndex
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${letter === " " ? "mx-3 sm:mx-4" : ""}`}
                style={{
                  color: `hsl(var(--primary))`,
                  textShadow: `
                    0 0 10px hsl(var(--primary) / 0.5),
                    0 0 20px hsl(var(--primary) / 0.3),
                    4px 4px 0 hsl(var(--accent))
                  `,
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </h1>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mt-12 sm:mt-16">
          {portfolioData.hero.manifesto.map((text, index) => (
            <div
              key={index}
              className="border-4 border-primary bg-primary/5 px-4 sm:px-6 py-6 sm:py-8 hover:bg-primary/10 hover:scale-105 transition-all duration-300 hover-elevate active-elevate-2 cursor-default"
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
              data-testid={`manifesto-item-${index}`}
            >
              <p
                className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold tracking-wider"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16">
          <button
            onClick={() =>
              document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-6 sm:px-8 py-3 sm:py-4 border-4 border-primary bg-primary text-primary-foreground font-bold text-base sm:text-lg tracking-wider hover-elevate active-elevate-2 overflow-hidden"
            data-testid="button-explore"
          >
            <span className="relative z-10">EXPLORE MY WORK</span>
            <div className="absolute inset-0 bg-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <div
        className="pointer-events-none fixed w-8 h-8 border-4 border-primary rounded-full mix-blend-difference hidden lg:block"
        style={{
          left: `${mousePosition.x - 16}px`,
          top: `${mousePosition.y - 16}px`,
          transition: "all 0.1s ease-out",
        }}
      />
    </section>
  );
}
