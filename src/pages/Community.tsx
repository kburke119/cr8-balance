import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NewsletterBar from "@/components/common/NewsletterBar";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

const upcomingEvents = [
  {
    id: "cannabis-101-workshop",
    title: "Cannabis 101: Beginner's Workshop",
    date: "January 15, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Cre8 Balance Education Center",
    type: "Workshop",
    capacity: "Limited to 20 participants",
    description: "Perfect for cannabis newcomers. Learn about strains, consumption methods, dosing, and safety in a supportive environment.",
    status: "upcoming"
  },
  {
    id: "wellness-wednesday",
    title: "Wellness Wednesday: Cannabis & Yoga",
    date: "January 22, 2025", 
    time: "7:00 PM - 8:30 PM",
    location: "Partner Studio Downtown",
    type: "Wellness",
    capacity: "Open to all levels",
    description: "Combine gentle cannabis consumption with restorative yoga for deep relaxation and mindfulness.",
    status: "upcoming"
  },
  {
    id: "strain-tasting",
    title: "Guided Strain Tasting & Education",
    date: "January 29, 2025",
    time: "4:00 PM - 6:00 PM", 
    location: "Cre8 Balance Dispensary",
    type: "Tasting",
    capacity: "18+ participants",
    description: "Explore different strains, terpene profiles, and effects with our cannabis educators. Light refreshments provided.",
    status: "upcoming"
  },
  {
    id: "cooking-class",
    title: "Cannabis Cooking: Microdose Edibles",
    date: "February 5, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "Community Kitchen Space",
    type: "Cooking",
    capacity: "12 participants",
    description: "Learn to make precise, low-dose edibles for daily wellness. Take home recipes and samples.",
    status: "upcoming"
  },
  {
    id: "senior-session",
    title: "Cannabis for Seniors: Health & Wellness",
    date: "February 12, 2025",
    time: "1:00 PM - 3:00 PM",
    location: "Senior Community Center",
    type: "Education",
    capacity: "25 participants",
    description: "Age-specific education about cannabis for pain management, sleep, and quality of life. Medical professionals present.",
    status: "upcoming"
  },
  {
    id: "monthly-meetup",
    title: "Monthly Community Meetup",
    date: "February 19, 2025",
    time: "6:30 PM - 8:30 PM",
    location: "Cre8 Balance Lounge",
    type: "Social",
    capacity: "Open community event",
    description: "Casual gathering for community members to share experiences, ask questions, and connect with like-minded individuals.",
    status: "upcoming"
  }
];

export default function Community() {
  return (
    <>
      <SEO
        title="Community & Events | Cannabis Education & Wellness | Cre8 Balance"
        description="Join our cannabis community events, workshops, and educational sessions. Connect with like-minded individuals and learn about intentional cannabis use."
        canonical={`${siteConfig.url}/community`}
      />

      <div className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-6">
              Community & Events
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect with fellow cannabis enthusiasts through educational workshops, wellness events, and community gatherings focused on intentional use and lifestyle integration.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-heading font-bold text-charcoal mb-8 text-center">
              Upcoming Events
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <Card 
                  key={event.id} 
                  className="border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  data-testid={`event-card-${event.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Badge 
                        variant="secondary" 
                        className="bg-primary/10 text-primary"
                      >
                        {event.type}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {event.status}
                      </Badge>
                    </div>
                    
                    <h3 className="text-lg font-heading font-semibold text-charcoal mb-3">
                      {event.title}
                    </h3>
                    
                    <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        {event.capacity}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4">
                      {event.description}
                    </p>
                    
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      data-testid={`button-register-${event.id}`}
                    >
                      Register Interest
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border border-border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-charcoal mb-3">
                Educational Workshops
              </h3>
              <p className="text-muted-foreground">
                In-depth learning sessions covering cannabis basics, advanced topics, and specialized use cases for health and wellness.
              </p>
            </Card>

            <Card className="border border-border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-charcoal mb-3">
                Wellness Events
              </h3>
              <p className="text-muted-foreground">
                Yoga, meditation, cooking classes, and other wellness-focused activities that incorporate mindful cannabis use.
              </p>
            </Card>

            <Card className="border border-border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-charcoal mb-3">
                Community Meetups
              </h3>
              <p className="text-muted-foreground">
                Casual gatherings for networking, sharing experiences, and building connections within the cannabis community.
              </p>
            </Card>
          </div>

          <div className="bg-muted/30 rounded-2xl p-8 text-center mb-16">
            <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">
              Event Guidelines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
              <div>
                <h3 className="font-heading font-semibold text-charcoal mb-2">Participation Requirements</h3>
                <ul className="text-muted-foreground text-sm space-y-1">
                  <li>• Must be 21+ or qualified medical patient</li>
                  <li>• Valid ID required for all events</li>
                  <li>• Some events require advance registration</li>
                  <li>• Consumption events limited to legal participants</li>
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-charcoal mb-2">Event Policies</h3>
                <ul className="text-muted-foreground text-sm space-y-1">
                  <li>• Respectful, inclusive environment for all</li>
                  <li>• No photography without consent</li>
                  <li>• Transportation assistance available</li>
                  <li>• Accessible venues whenever possible</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsletterBar />
    </>
  );
}
