import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock } from "lucide-react";

const blogPosts = [
  {
    id: "transformers",
    date: "Nov 2024",
    readTime: "6 min",
    title: "Why Transformers Dominate: From BERT to GPT",
    excerpt: "Attention mechanisms revolutionized NLP by eliminating recurrence. Exploring how self-attention, positional encoding, and parallel processing enable models like GPT to scale beyond LSTM limits while maintaining context across thousands of tokens.",
    tags: ["AI/ML", "Transformers", "NLP"],
  },
  {
    id: "brutalist-dev",
    date: "Oct 2024",
    readTime: "5 min",
    title: "The Brutalist Approach to Full-Stack Development",
    excerpt: "Modern web dev is bloated. Strip away the fluff—lean backend APIs, reactive frontends, zero unnecessary abstractions. Build fast, deploy faster, iterate ruthlessly.",
    tags: ["Full-Stack", "Architecture", "Philosophy"],
  },
  {
    id: "ml-production",
    date: "Sep 2024",
    readTime: "8 min",
    title: "Deploying ML Models: Theory vs Production Reality",
    excerpt: "Your model has 95% accuracy in notebooks but crashes in production. Discussing containerization, API latency, model versioning, data drift monitoring, and the unglamorous engineering that separates research from real-world ML systems.",
    tags: ["MLOps", "DevOps", "Production"],
  },
  {
    id: "rest-graphql",
    date: "Aug 2024",
    readTime: "7 min",
    title: "RESTful APIs Are Dead. Long Live GraphQL? Not So Fast.",
    excerpt: "GraphQL promised to solve over-fetching and under-fetching. But it introduced complexity, security concerns, and caching nightmares. When REST is enough, when GraphQL shines, and why most teams overcomplicate their data layer.",
    tags: ["Backend", "APIs", "Architecture"],
  },
];

export function ThoughtsSection() {
  return (
    <section
      id="thoughts"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-thoughts"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // THOUGHTS
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Raw technical insights without the buzzword spam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post, index) => (
            <Card
              key={post.id}
              className="border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/60 transition-all duration-300 rounded-sm group cursor-pointer"
              data-testid={`card-blog-${post.id}`}
            >
              <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground font-mono">
                <span>{post.date}</span>
                <span className="text-primary/50">•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-primary/20 text-primary/70 text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center text-primary text-sm font-mono group-hover:text-accent transition-colors">
                Read Article
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground font-mono italic">
            Full articles coming soon. Building in public, one brutal insight at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
