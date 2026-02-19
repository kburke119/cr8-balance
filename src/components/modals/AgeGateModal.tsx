import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function AgeGateModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already verified age
    const ageVerified = localStorage.getItem('cb_age_verified');
    if (!ageVerified) {
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    }
  }, []);

  const handleAgeVerify = () => {
    localStorage.setItem('cb_age_verified', 'true');
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  const handleExit = () => {
    window.location.href = 'https://google.com';
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} modal={true}>
      <DialogContent 
        className="sm:max-w-lg p-10 text-center bg-gradient-to-br from-white to-slate-50/50 border-2 border-border shadow-2xl rounded-3xl z-[100] backdrop-blur-sm" 
        data-testid="age-gate-modal" 
        onPointerDownOutside={(e) => e.preventDefault()} 
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogTitle className="sr-only">Age Verification Required</DialogTitle>
        <DialogDescription className="sr-only">
          Please confirm you are 21 years or older or a registered medical patient to access this cannabis education website.
        </DialogDescription>
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-white to-slate-100 shadow-lg flex items-center justify-center p-4 ring-2 ring-primary/20">
            <img 
              src="/cre8-balance-logo-new.png" 
              alt="Cre8 Balance Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="text-3xl font-heading font-bold text-charcoal mb-3 tracking-tight">
            Welcome to Cre8 Balance
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-sm mx-auto">
            Cannabis education for intentional wellness
          </p>
          <div className="mt-4 pt-4 border-t border-border/30">
            <p className="text-sm text-charcoal font-medium">
              Please confirm you meet the age requirements
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <Button 
            onClick={handleAgeVerify}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base rounded-xl border-2 border-primary hover:border-primary/90 transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            data-testid="button-age-verify"
          >
            I am 21+ or a registered medical patient
          </Button>
          <Button 
            onClick={handleExit}
            variant="ghost"
            className="w-full h-10 text-muted-foreground hover:text-charcoal font-medium rounded-xl border-2 border-border hover:border-muted-foreground transition-all duration-200"
            data-testid="button-exit-site"
          >
            Exit Site
          </Button>
        </div>
        
        <div className="mt-8 pt-6 border-t border-border/30">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
            By continuing, you acknowledge you are of legal age to view cannabis-related content in your jurisdiction and agree to our terms of use.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
