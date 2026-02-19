import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";
import { Moon, Heart, Eye, Zap, Users, Sun } from "lucide-react";

const benefits = [
  {
    id: "sleep",
    title: "Better Sleep",
    icon: Moon,
    description: "Find restful, restorative sleep with cannabis strains and products specifically chosen for evening wind-down routines.",
    whatItHelps: "Insomnia, racing thoughts, physical tension, irregular sleep patterns",
    formats: ["Indica-dominant flower", "THC tinctures", "CBD + CBN gummies", "Vape cartridges"],
    compounds: "CBN (sedating), Myrcene (relaxing), Linalool (calming)",
  },
  {
    id: "stress",
    title: "Stress Relief",
    icon: Heart,
    description: "Manage daily stress and anxiety with carefully selected strains and consumption methods for calming effects.",
    whatItHelps: "Chronic stress, anxiety, overwhelm, tension headaches",
    formats: ["Balanced THC:CBD flower", "Microdose edibles", "CBD tinctures", "Topical salves"],
    compounds: "CBD (anxiolytic), Limonene (mood-lifting), Beta-caryophyllene (anti-anxiety)",
  },
  {
    id: "focus",
    title: "Focus & Clarity",
    icon: Eye,
    description: "Enhance concentration and mental clarity for productive work and creative pursuits with microdosing techniques.",
    whatItHelps: "ADHD symptoms, creative blocks, mental fog, procrastination",
    formats: ["Sativa-dominant microdose", "Low-dose vapes", "CBD + small THC", "Energizing tinctures"],
    compounds: "THCV (focus), Pinene (alertness), Terpinolene (uplifting)",
  },
  {
    id: "recovery",
    title: "Post-Workout Recovery",
    icon: Zap,
    description: "Support muscle recovery and reduce inflammation after exercise with targeted topicals and consumption methods.",
    whatItHelps: "Muscle soreness, inflammation, joint pain, workout fatigue",
    formats: ["CBD topicals", "Anti-inflammatory edibles", "Recovery tinctures", "Cooling balms"],
    compounds: "CBD (anti-inflammatory), CBG (muscle recovery), Beta-caryophyllene (pain relief)",
  },
  {
    id: "social",
    title: "Social Balance",
    icon: Users,
    description: "Discover cannabis as a mindful alternative to alcohol for social situations and recreational enjoyment.",
    whatItHelps: "Social anxiety, alcohol reduction, party enhancement, conversation flow",
    formats: ["Social hybrid strains", "Low-dose edibles", "Shareable vapes", "Mocktail tinctures"],
    compounds: "THC + CBD (balanced high), Limonene (social), Pinene (clarity)",
  },
  {
    id: "balance",
    title: "Daily Balance",
    icon: Sun,
    description: "Integrate cannabis thoughtfully into your daily wellness routine for sustained mood and energy balance.",
    whatItHelps: "Mood swings, energy dips, general wellness, stress management",
    formats: ["Microdose edibles", "Balanced tinctures", "Daily CBD", "Routine vapes"],
    compounds: "1:1 THC:CBD (balance), Full-spectrum (entourage effect), Adaptogenic terpenes",
  },
];

export default function Benefits() {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Cannabis Benefits | Sleep, Stress, Focus & Recovery | Cre8 Balance"
        description="Learn how cannabis can support better sleep, stress relief, focus, recovery, and daily balance. Evidence-based guide to intentional cannabis use for wellness."
        canonical={`${siteConfig.url}/benefits`}
      />

      <div className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-6">
              Benefits of Cannabis
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how intentional cannabis use can support your wellness goals through education, quality products, and mindful consumption practices.
            </p>
          </div>

          <div className="space-y-12">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.id} id={benefit.id} className="border border-border rounded-2xl overflow-hidden" data-testid={`benefit-${benefit.id}`}>
                  <CardContent className="p-8 lg:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                      <div>
                        <div className="flex items-center mb-6">
                          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mr-4">
                            <Icon className="w-8 h-8 text-primary" />
                          </div>
                          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-charcoal">
                            {benefit.title}
                          </h2>
                        </div>
                        <p className="text-lg text-muted-foreground mb-6">
                          {benefit.description}
                        </p>
                        
                        <div className="mb-6">
                          <h3 className="font-heading font-semibold text-charcoal mb-3">What it helps with:</h3>
                          <p className="text-muted-foreground">{benefit.whatItHelps}</p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h3 className="font-heading font-semibold text-charcoal mb-3">Common formats:</h3>
                          <div className="flex flex-wrap gap-2">
                            {benefit.formats.map((format) => (
                              <Badge key={format} variant="secondary" className="bg-muted text-muted-foreground">
                                {format}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-heading font-semibold text-charcoal mb-3">Key cannabinoids & terpenes:</h3>
                          <p className="text-muted-foreground text-sm">{benefit.compounds}</p>
                        </div>

                        <div className="bg-muted/50 rounded-xl p-4">
                          <p className="text-sm text-muted-foreground">
                            <strong className="text-foreground">Start low, go slow:</strong> Begin with the lowest recommended dose and wait for effects before increasing. Individual tolerance varies significantly.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-16 bg-muted/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">
              Important Disclaimer
            </h2>
            <div className="text-muted-foreground space-y-2 max-w-3xl mx-auto">
              <p>This content is for educational purposes only and is not medical advice.</p>
              <p>Cannabis affects everyone differently. Consult with your healthcare professional before using cannabis, especially if you have medical conditions or take medications.</p>
              <p>For adults 21+ and qualified medical patients only. Do not drive under the influence. Keep out of reach of children.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
