import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";

const pillars = [
  {
    id: "morning-focus",
    title: "Morning Focus",
    time: "6:00 - 8:00 AM",
    color: "primary",
    description: "Start your day with intention and clarity through mindful microdosing.",
    routine: [
      "2.5mg THC microdose or CBD tincture",
      "5-minute morning pages journaling",
      "Box breathing (4-4-4-4 pattern)",
      "Intention setting for the day",
      "Light stretching or yoga"
    ],
    benefits: "Enhanced focus, reduced morning anxiety, intentional day planning",
    tips: "Wait 30-60 minutes before increasing dose. Stay hydrated and eat a light breakfast."
  },
  {
    id: "post-workout-recovery",
    title: "Post-Workout Recovery",
    time: "Post-Exercise",
    color: "secondary",
    description: "Support muscle recovery and reduce inflammation after physical activity.",
    routine: [
      "CBD topical application to sore areas",
      "10mg CBD + 2.5mg THC recovery edible",
      "Gentle stretching sequence",
      "Epsom salt bath or shower",
      "Protein-rich snack and hydration"
    ],
    benefits: "Reduced muscle soreness, faster recovery, improved sleep quality",
    tips: "Apply topicals immediately post-workout. Combine with ice or heat therapy as needed."
  },
  {
    id: "evening-wind-down",
    title: "Evening Wind-Down",
    time: "7:00 - 9:00 PM",
    color: "accent",
    description: "Create a peaceful transition from day to night with relaxing cannabis rituals.",
    routine: [
      "5mg THC + 5mg CBD evening blend",
      "10-minute guided meditation",
      "Screen-free time (books, music, art)",
      "Herbal tea or warm drink",
      "Gratitude journaling"
    ],
    benefits: "Reduced stress, better sleep preparation, mindful evening routine",
    tips: "Start 2-3 hours before desired bedtime. Dim lights and avoid stimulating activities."
  },
  {
    id: "restorative-sleep",
    title: "Restorative Sleep",
    time: "9:00 PM - 11:00 PM",
    color: "primary",
    description: "Optimize your sleep environment and routine for deep, restorative rest.",
    routine: [
      "Indica-dominant strain or CBN gummies",
      "Cool, dark bedroom (65-68°F)",
      "No screens 1 hour before bed",
      "Consistent sleep/wake times",
      "White noise or earplugs"
    ],
    benefits: "Deeper sleep, faster sleep onset, improved sleep consistency",
    tips: "Track sleep patterns. Adjust dosage based on sleep quality, not just falling asleep."
  },
  {
    id: "social-balance",
    title: "Social Balance",
    time: "Social Events",
    color: "secondary",
    description: "Navigate social situations mindfully with cannabis as an alcohol alternative.",
    routine: [
      "2.5-5mg social strain edible",
      "Hydrate with sparkling water",
      "Set consumption limits beforehand",
      "Choose supportive social environments",
      "Plan safe transportation"
    ],
    benefits: "Enhanced conversations, reduced social anxiety, mindful socializing",
    tips: "Wait for full effects before redosing. Communicate boundaries with friends."
  }
];

export default function Pillars() {
  return (
    <>
      <SEO
        title="Five Wellness Pillars | Cannabis Routines for Balance | Cre8 Balance"
        description="Discover five practical wellness pillars that blend cannabis with mindful practices for morning focus, recovery, evening wind-down, sleep, and social balance."
        canonical={`${siteConfig.url}/pillars`}
      />

      <div className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-6">
              Five Pillars of Wellness
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Practical routines that blend cannabis with mindful practices for everyday balance. Each pillar represents a different aspect of intentional living.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <Card 
                key={pillar.id} 
                id={pillar.id}
                className={`border-2 border-${pillar.color}/20 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300`}
                data-testid={`pillar-${pillar.id}`}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`w-4 h-4 bg-${pillar.color} rounded-full mr-4`}></div>
                    <div>
                      <h2 className="text-2xl font-heading font-bold text-charcoal">
                        {pillar.title}
                      </h2>
                      <p className={`text-${pillar.color} font-medium`}>{pillar.time}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-heading font-semibold text-charcoal mb-3">Routine:</h3>
                      <ul className="space-y-2">
                        {pillar.routine.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className={`w-2 h-2 bg-${pillar.color} rounded-full mt-2 mr-3 flex-shrink-0`}></span>
                            <span className="text-muted-foreground text-sm">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-heading font-semibold text-charcoal mb-2">Benefits:</h3>
                      <p className="text-muted-foreground text-sm">{pillar.benefits}</p>
                    </div>

                    <div className="bg-muted/50 rounded-xl p-4">
                      <h4 className="font-semibold text-charcoal text-sm mb-2">Pro Tips:</h4>
                      <p className="text-muted-foreground text-sm">{pillar.tips}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">
              Personalize Your Practice
            </h2>
            <div className="text-muted-foreground space-y-3 max-w-3xl mx-auto">
              <p>
                These pillars are starting points, not rigid rules. Listen to your body, track what works, and adjust based on your unique needs and lifestyle.
              </p>
              <p>
                <strong className="text-foreground">Remember:</strong> Start with one pillar at a time. Consistency matters more than perfection. Allow 2-3 weeks to establish each routine before adding another.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
