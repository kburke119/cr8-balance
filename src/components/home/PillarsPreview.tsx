import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

const pillars = [
  {
    id: "morning-focus",
    title: "Morning Focus",
    description: "Microdose + journaling + breathwork for clarity and intention-setting.",
    time: "6:00 - 8:00 AM",
    color: "primary",
  },
  {
    id: "recovery",
    title: "Recovery",
    description: "CBD topicals + stretching + hydration for muscle recovery and inflammation relief.",
    time: "Post-Workout",
    color: "secondary",
  },
  {
    id: "wind-down",
    title: "Wind-Down",
    description: "Low-dose THC + meditation + screen-free time for evening relaxation.",
    time: "7:00 - 9:00 PM",
    color: "accent",
  },
  {
    id: "sleep",
    title: "Sleep",
    description: "Indica-dominant strains + bedroom optimization + consistent timing.",
    time: "9:00 PM - 11:00 PM",
    color: "primary",
  },
  {
    id: "social-balance",
    title: "Social Balance",
    description: "Cannabis as an alcohol alternative for mindful social experiences.",
    time: "Social Events",
    color: "secondary",
  },
];

export default function PillarsPreview() {
  return (
    <section id="pillars" className="py-12 sm:py-16 bg-muted/30" data-testid="pillars-preview">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <div className="w-3 h-3 bg-accent rounded-full"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold bg-gradient-to-r from-secondary via-charcoal to-accent bg-clip-text text-transparent mb-3">
            Five Pillars of Wellness
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical routines that blend cannabis with mindful practices for everyday balance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <Card 
              key={pillar.id} 
              className={`border border-${pillar.color}/20 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              data-testid={`pillar-card-${pillar.id}`}
            >
              <CardContent className="p-5">
                <div className="flex items-center mb-4">
                  <div className={`w-3 h-3 bg-${pillar.color} rounded-full mr-3`}></div>
                  <h3 className="text-lg font-heading font-semibold text-charcoal">{pillar.title}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{pillar.description}</p>
                <div className={`text-sm text-${pillar.color} font-medium`}>{pillar.time}</div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
