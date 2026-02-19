import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Moon, Heart, Eye, Zap, Users, Sun } from "lucide-react";

const benefits = [
  {
    id: "sleep",
    title: "Better Sleep",
    description: "Find restful, restorative sleep with cannabis strains and products specifically chosen for evening wind-down routines.",
    icon: Moon,
    color: "primary",
  },
  {
    id: "stress",
    title: "Stress Relief", 
    description: "Manage daily stress and anxiety with carefully selected strains and consumption methods for calming effects.",
    icon: Heart,
    color: "secondary",
  },
  {
    id: "focus",
    title: "Focus & Clarity",
    description: "Enhance concentration and mental clarity for productive work and creative pursuits with microdosing techniques.",
    icon: Eye,
    color: "accent",
  },
  {
    id: "recovery",
    title: "Post-Workout Recovery",
    description: "Support muscle recovery and reduce inflammation after exercise with targeted topicals and consumption methods.",
    icon: Zap,
    color: "primary",
  },
  {
    id: "social",
    title: "Social Balance",
    description: "Discover cannabis as a mindful alternative to alcohol for social situations and recreational enjoyment.",
    icon: Users,
    color: "secondary",
  },
  {
    id: "balance",
    title: "Daily Balance",
    description: "Integrate cannabis thoughtfully into your daily wellness routine for sustained mood and energy balance.",
    icon: Sun,
    color: "accent",
  },
];

export default function BenefitsPreview() {
  return (
    <section className="py-8 sm:py-12 bg-gradient-to-br from-surface to-white" data-testid="benefits-preview">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-1 mb-4">
            <div className="w-8 h-1 bg-primary rounded-full"></div>
            <div className="w-8 h-1 bg-secondary rounded-full"></div>
            <div className="w-8 h-1 bg-accent rounded-full"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold brand-text-gradient mb-4 leading-tight">
            Discover Your Balance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Learn how cannabis can support your wellness journey with intention and education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={benefit.id} 
                className="section-card rounded-3xl transition-all duration-300"
                data-testid={`benefit-card-${benefit.id}`}
              >
                <CardContent className="p-6 lg:p-8">
                  <div className={`w-16 h-16 bg-${benefit.color}/10 rounded-3xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-8 h-8 text-${benefit.color}`} />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-charcoal mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {benefit.description}
                  </p>
                  <Link href={`/benefits#${benefit.id}`}>
                    <span className="text-primary hover:text-primary/80 font-medium inline-flex items-center transition-colors">
                      Learn more
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </span>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-semibold" data-testid="button-explore-benefits">
            <Link href="/benefits">
              Explore All Benefits
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
