import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CTASection() {
  const shopUrl = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-primary/5 to-secondary/5" data-testid="cta-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-6 leading-tight">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of premium cannabis products, each chosen to support your specific wellness goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-semibold" data-testid="button-cta-shop">
              <a href={shopUrl} target="_blank" rel="noopener">
                Shop Products
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-10 py-4 text-lg font-semibold" 
              data-testid="button-cta-guidance"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get Guidance
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
