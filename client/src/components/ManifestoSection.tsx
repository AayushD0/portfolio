import { useEffect, useState, useRef } from "react";

const manifestoLines = [
  "I DON'T FOLLOW",
  "TEMPLATES.",
  "I CREATE",
  "EXPERIENCES",
  "THAT BREAK",
  "THE RULES.",
];

export function ManifestoSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && visibleLines.length === 0) {
            manifestoLines.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLines((prev) => [...prev, index]);
              }, index * 300);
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
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              hsl(var(--primary)),
              hsl(var(--primary)) 2px,
              transparent 2px,
              transparent 20px
            )`,
          }}
        />
      </div>

      <div className="absolute top-10 left-0 w-full h-2 bg-primary" />
      <div className="absolute bottom-10 right-0 w-full h-2 bg-primary" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {manifestoLines.map((line, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                visibleLines.includes(index)
                  ? "opacity-100 translate-x-0 rotate-0"
                  : "opacity-0 -translate-x-20 -rotate-3"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h2
                className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none text-primary uppercase"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  textShadow: "6px 6px 0 hsl(var(--accent))",
                  WebkitTextStroke: "2px hsl(var(--primary))",
                }}
                data-testid={`manifesto-line-${index}`}
              >
                {line}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24 max-w-4xl">
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed border-l-8 border-primary pl-6 sm:pl-8">
            As a <span className="text-primary font-bold">BTech Computer Science Engineer</span>,
            I merge cutting-edge technology with fearless innovation. From machine learning
            systems to full-stack applications, every project is an opportunity to push
            boundaries and deliver impact.
          </p>
        </div>
      </div>
    </section>
  );
}
