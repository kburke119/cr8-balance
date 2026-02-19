import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Benefits", href: "/benefits" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const shopUrl = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If not on home page, navigate to home with hash
    if (location !== '/') {
      window.location.href = '/#contact';
      return;
    }
    
    // If on home page, scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    setIsOpen(false); // Close mobile menu if open
  };


  return (
    <>
      {/* Skip link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-primary text-white px-4 py-2 z-50"
      >
        Skip to main content
      </a>
      
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-border z-30 shadow-sm" data-testid="header">
        <div className="container">
          <div className="flex items-center justify-between h-18 relative">
            <div className="absolute top-0 left-1/4 w-32 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-30"></div>
            {/* Logo */}
            <div className="flex items-center">
            <Link href="/" data-testid="link-home">
              <div className="flex items-center space-x-3">
                <img 
                  src="/cre8-balance-logo-new.png" 
                  alt="Cre8 Balance Logo" 
                  className="w-12 h-12 object-contain"
                />
                <span className="font-heading font-bold text-xl text-charcoal hidden sm:block">
                  Cre8 Balance
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              item.name === 'Contact' ? (
                <button
                  key={item.name}
                  onClick={handleContactClick}
                  className={`font-medium transition-colors hover:text-primary ${
                    location === '/' && document.getElementById('contact') ? "text-foreground" : "text-muted-foreground"
                  }`}
                  data-testid={`link-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  data-testid={`link-${item.name.toLowerCase()}`}
                >
                  <span
                    className={`font-medium transition-colors hover:text-primary ${
                      location === item.href ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              )
            ))}
          </nav>

          {/* Shop Now + Mobile Menu */}
          <div className="flex items-center space-x-4">
            <a href={shopUrl} target="_blank" rel="noopener" className="btn btn--primary hidden md:inline-block" style={{fontSize: '14px', padding: '10px 16px'}} data-testid="button-shop-now">
              Shop Now
            </a>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="w-6 h-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white border-l border-border shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading font-bold text-xl text-charcoal">Menu</span>
                </div>
                <nav className="space-y-2">
                  {navigation.map((item) => (
                    item.name === 'Contact' ? (
                      <button
                        key={item.name}
                        onClick={handleContactClick}
                        className={`block w-full py-4 px-4 font-medium text-lg text-left transition-all duration-200 rounded-xl hover:bg-slate-50 hover:text-primary active:bg-slate-100 ${
                          location === '/' && document.getElementById('contact') ? "text-foreground bg-slate-50" : "text-muted-foreground"
                        }`}
                        data-testid={`link-mobile-${item.name.toLowerCase()}`}
                      >
                        {item.name}
                      </button>
                    ) : (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        data-testid={`link-mobile-${item.name.toLowerCase()}`}
                      >
                        <span
                          className={`block w-full py-4 px-4 font-medium text-lg transition-all duration-200 rounded-xl hover:bg-slate-50 hover:text-primary active:bg-slate-100 ${
                            location === item.href ? "text-foreground bg-slate-50" : "text-muted-foreground"
                          }`}
                        >
                          {item.name}
                        </span>
                      </Link>
                    )
                  ))}
                </nav>
                
                {/* Mobile Shop Button */}
                <div className="mt-8 pt-6 border-t border-border">
                  <a 
                    href={shopUrl} 
                    target="_blank" 
                    rel="noopener" 
                    className="btn btn--primary w-full text-center block py-3 text-lg font-semibold"
                    onClick={() => setIsOpen(false)}
                    data-testid="button-mobile-shop-now"
                  >
                    Shop Now
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
