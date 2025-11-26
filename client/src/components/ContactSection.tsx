import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData, portfolioData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mail, Linkedin, Phone } from "lucide-react";

export function ContactSection() {
  const { toast } = useToast();
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      toast({
        title: "MESSAGE RECEIVED",
        description: "Thanks for reaching out! I'll respond soon.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "ERROR",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 text-center">
          <h2
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider uppercase text-primary mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            LET'S BUILD SOMETHING
            <br />
            <span className="text-accent">DANGEROUS</span>
          </h2>
          <div className="w-32 h-2 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-bold tracking-wider uppercase text-primary">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="border-4 border-primary bg-background text-foreground h-12 text-base focus-visible:ring-primary"
                          placeholder="YOUR NAME"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-bold tracking-wider uppercase text-primary">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          className="border-4 border-primary bg-background text-foreground h-12 text-base focus-visible:ring-primary"
                          placeholder="YOUR@EMAIL.COM"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-bold tracking-wider uppercase text-primary">
                        Message
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          className="border-4 border-primary bg-background text-foreground min-h-32 text-base focus-visible:ring-primary resize-none"
                          placeholder="YOUR MESSAGE HERE..."
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full border-4 border-primary bg-primary text-primary-foreground h-14 text-lg font-bold tracking-wider uppercase"
                  disabled={form.formState.isSubmitting}
                  data-testid="button-submit"
                >
                  {form.formState.isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </Button>
              </form>
            </Form>
          </div>

          <div className="space-y-8">
            <div>
              <h3
                className="text-3xl sm:text-4xl font-bold tracking-wider uppercase text-primary mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Connect With Me
              </h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${portfolioData.social.email}`}
                  className="flex items-center gap-4 p-4 border-4 border-primary bg-background hover-elevate active-elevate-2 group"
                  data-testid="link-email"
                >
                  <div className="w-12 h-12 bg-primary flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">EMAIL</p>
                    <p className="text-base sm:text-lg font-bold text-foreground">
                      {portfolioData.social.email}
                    </p>
                  </div>
                </a>

                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border-4 border-primary bg-background hover-elevate active-elevate-2 group"
                  data-testid="link-linkedin"
                >
                  <div className="w-12 h-12 bg-primary flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Linkedin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">LINKEDIN</p>
                    <p className="text-base sm:text-lg font-bold text-foreground">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${portfolioData.social.phone}`}
                  className="flex items-center gap-4 p-4 border-4 border-primary bg-background hover-elevate active-elevate-2 group"
                  data-testid="link-phone"
                >
                  <div className="w-12 h-12 bg-primary flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">PHONE</p>
                    <p className="text-base sm:text-lg font-bold text-foreground">
                      {portfolioData.social.phone}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="border-4 border-accent bg-accent/10 p-6 sm:p-8">
              <p className="text-lg sm:text-xl font-bold text-accent mb-4 tracking-wider">
                CURRENTLY AVAILABLE FOR:
              </p>
              <ul className="space-y-2 text-foreground/90">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent mt-2" />
                  <span>Full-time Software Engineering Roles</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent mt-2" />
                  <span>Freelance Projects & Consulting</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-accent mt-2" />
                  <span>Collaboration on Open Source</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 sm:mt-24 text-center">
        <p className="text-sm font-mono text-muted-foreground">
          © {new Date().getFullYear()} Aayush Dhama. Built with rebellion & code.
        </p>
      </div>
    </section>
  );
}
