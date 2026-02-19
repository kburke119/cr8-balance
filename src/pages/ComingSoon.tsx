import { Leaf, Mail } from "lucide-react";
import logoUrl from "@assets/Untitled design (2)_1760632825295.png";

export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50/40 to-red-50/30 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background elements using brand colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="max-w-2xl w-full text-center relative z-10">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            {/* Glowing ring effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-secondary rounded-full blur-xl opacity-20 animate-pulse"></div>
            
            {/* Logo container */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center transform hover:scale-105 transition-all duration-300">
              <img 
                src={logoUrl}
                alt="Cre8 Balance Logo" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-charcoal mb-3 tracking-tight">
            Something Exciting is Coming
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="w-5 h-5 text-primary" />
            <p className="text-lg md:text-xl text-charcoal font-medium">
              Cannabis Education & Wellness
            </p>
          </div>
          
          <div className="max-w-lg mx-auto mb-6">
            <p className="text-base text-charcoal/80 leading-relaxed">
              We're preparing something special for your intentional cannabis wellness journey.
            </p>
          </div>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
              <Leaf className="w-8 h-8 md:w-10 md:h-10 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-sm md:text-base text-charcoal mb-1">Expert Guidance</h3>
            <p className="text-xs text-muted-foreground hidden md:block">Evidence-based education</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center border border-secondary/20">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-heading font-semibold text-sm md:text-base text-charcoal mb-1">Wellness Focus</h3>
            <p className="text-xs text-muted-foreground hidden md:block">Sleep & recovery</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center border border-accent/20">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-heading font-semibold text-sm md:text-base text-charcoal mb-1">Education First</h3>
            <p className="text-xs text-muted-foreground hidden md:block">Learning resources</p>
          </div>
        </div>

        {/* Google Lead Gen Form */}
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-4 md:p-6 border-2 border-primary shadow-xl">
            <div className="mb-4 text-center">
              <h3 className="font-heading font-bold text-xl md:text-2xl text-charcoal mb-2">Stay Connected</h3>
              <p className="text-sm text-muted-foreground">
                Receive updates on our evidence-based cannabis education platform
              </p>
            </div>
            <div className="w-full overflow-hidden rounded-lg" style={{ height: '650px' }}>
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLSd6EiwSW46ZX5FhysYM-2NXIZfFvhTvW8K2mmlaqXYwtrtLXQ/viewform?embedded=true" 
                width="100%" 
                height="1000" 
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                className="w-full"
                style={{ marginTop: '-240px' }}
                title="Stay Connected Form"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-border/30">
          <p className="text-xs text-muted-foreground">
            © 2025 Cre8 Balance. Cannabis education for intentional wellness.
          </p>
        </div>
      </div>
    </div>
  );
}
