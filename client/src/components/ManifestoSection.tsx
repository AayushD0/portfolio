import { useEffect, useRef, useState } from "react";

const manifestoLines = [
  "I DON'T BUILD",
  "TEMPLATES.",
  "I BUILD",
  "INTELLIGENCE.",
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && visibleLines.length === 0) {
            manifestoLines.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLines((prev) => [...prev, index]);
              }, index * 250);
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
      id="manifesto"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-40 bg-background overflow-hidden"
      data-testid="section-manifesto"
    >
      <div className="absolute inset-0 cyber-grid opacity-30" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider">
            // PERSONAL MANIFESTO
          </h2>
        </div>

        <div className="space-y-2 sm:space-y-4 mb-12 sm:mb-16">
          {manifestoLines.map((line, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                visibleLines.includes(index)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h2
                className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none uppercase ${
                  index % 2 === 0 ? "text-foreground" : "text-primary neon-text-purple"
                }`}
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                }}
                data-testid={`manifesto-line-${index}`}
              >
                {line}
              </h2>
            </div>
          ))}
        </div>

        <div className="max-w-4xl">
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed border-l-2 border-primary pl-6 sm:pl-8">
            Every line of code is a statement. Every system I architect is designed to scale, 
            to think, to evolve. I merge full-stack engineering with innovation to create 
            applications that don't just work—they <span className="text-accent">adapt</span>, 
            <span className="text-primary"> predict</span>, and 
            <span className="text-destructive"> dominate</span> their domain.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 flex flex-wrap gap-4 sm:gap-6">
          <div className="px-6 py-3 border border-primary/30 bg-primary/5 rounded-sm">
            <span className="text-xs sm:text-sm font-mono text-muted-foreground">ZERO COMPROMISE.</span>
          </div>
          <div className="px-6 py-3 border border-accent/30 bg-accent/5 rounded-sm">
            <span className="text-xs sm:text-sm font-mono text-muted-foreground">MAXIMUM IMPACT.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
