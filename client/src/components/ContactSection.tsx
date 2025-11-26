import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData, portfolioData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function ContactSection() {
  const { toast } = useToast();
  const [terminalText, setTerminalText] = useState("");
  const fullText = "$ CONTACT_SYSTEM initialized...\n$ Waiting for input...\n_";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTerminalText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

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
        title: "MESSAGE TRANSMITTED",
        description: "Your message has been received. Expect a response soon.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "TRANSMISSION FAILED",
        description: error instanceof Error ? error.message : "Connection error. Please retry.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-background"
      data-testid="section-contact"
    >
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-mono text-primary tracking-wider mb-4">
            // CONTACT
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Execute communication protocol
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Card className="border border-primary/30 bg-card/50 backdrop-blur-sm p-6 sm:p-8 rounded-sm">
            <div className="mb-6">
              <span className="text-xs font-mono text-primary/60 uppercase tracking-wider">
                TERMINAL OUTPUT
              </span>
            </div>
            <div className="font-mono text-sm text-accent mb-8 min-h-[80px] whitespace-pre-line">
              {terminalText}
              <span className="animate-pulse">|</span>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${portfolioData.social.email}`}
                className="flex items-center gap-4 p-4 border border-primary/20 bg-background/50 rounded-sm hover:border-primary/50 transition-colors group"
                data-testid="link-email"
              >
                <Mail className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {portfolioData.social.email}
                </span>
              </a>

              <a
                href={`tel:${portfolioData.social.phone}`}
                className="flex items-center gap-4 p-4 border border-primary/20 bg-background/50 rounded-sm hover:border-primary/50 transition-colors group"
                data-testid="link-phone"
              >
                <Phone className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {portfolioData.social.phone}
                </span>
              </a>

              <div className="flex items-center gap-4 p-4 border border-primary/20 bg-background/50 rounded-sm">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Delhi, India
                </span>
              </div>
            </div>
          </Card>

          <Card className="border border-primary/30 bg-card/50 backdrop-blur-sm p-6 sm:p-8 rounded-sm">
            <div className="mb-6">
              <span className="text-xs font-mono text-primary/60 uppercase tracking-wider">
                CONTACT FORM
              </span>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary font-mono text-sm">
                            {">"}
                          </span>
                          <Input
                            {...field}
                            className="pl-8 border-primary/30 bg-background/50 text-foreground h-12 font-mono text-sm focus-visible:ring-primary focus-visible:border-primary rounded-sm"
                            placeholder="name"
                            data-testid="input-name"
                          />
                        </div>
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
                      <FormControl>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary font-mono text-sm">
                            {">"}
                          </span>
                          <Input
                            {...field}
                            type="email"
                            className="pl-8 border-primary/30 bg-background/50 text-foreground h-12 font-mono text-sm focus-visible:ring-primary focus-visible:border-primary rounded-sm"
                            placeholder="email"
                            data-testid="input-email"
                          />
                        </div>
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
                      <FormControl>
                        <div className="relative">
                          <span className="absolute left-3 top-4 text-primary font-mono text-sm">
                            {">"}
                          </span>
                          <Textarea
                            {...field}
                            className="pl-8 border-primary/30 bg-background/50 text-foreground min-h-28 font-mono text-sm focus-visible:ring-primary focus-visible:border-primary resize-none rounded-sm"
                            placeholder="message"
                            data-testid="input-message"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full border border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground h-12 font-mono text-sm tracking-wider transition-all duration-300 rounded-sm"
                  disabled={form.formState.isSubmitting}
                  data-testid="button-submit"
                >
                  {form.formState.isSubmitting ? (
                    "TRANSMITTING..."
                  ) : (
                    <>
                      EXECUTE {">"}{">"}  SEND
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </Card>
        </div>

        <div className="mt-16 sm:mt-24 text-center border-t border-primary/20 pt-8">
          <p className="text-xs font-mono text-muted-foreground">
            © {new Date().getFullYear()} AAYUSH DHAMA // BUILT WITH CODE & CAFFEINE
          </p>
        </div>
      </div>
    </section>
  );
}
