import { useEffect } from "react";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";

export default function ShopRedirect() {
  useEffect(() => {
    const url = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";
    
    // Redirect after a brief delay to allow SEO component to render
    const timer = setTimeout(() => {
      window.location.replace(url);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const shopUrl = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";

  return (
    <>
      <SEO
        title="Shop Cannabis Products | Cre8 Balance"
        description="Redirecting to our online dispensary store with premium cannabis products for wellness and lifestyle."
        canonical={`${siteConfig.url}/shop`}
      />
      
      <main className="min-h-[60vh] grid place-items-center p-8 text-center" data-testid="shop-redirect">
        <div>
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white shadow-lg flex items-center justify-center p-3">
            <img 
              src="/cre8-balance-logo-new.png" 
              alt="Cre8 Balance Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl font-heading font-semibold text-charcoal mb-4">
            Taking you to our shop…
          </h1>
          <p className="text-muted-foreground mb-6">
            Redirecting to our premium cannabis product selection
          </p>
          <p className="text-sm text-muted-foreground">
            If nothing happens,{" "}
            <a 
              className="text-primary hover:text-primary/80 underline font-medium" 
              href={shopUrl} 
              target="_blank" 
              rel="noopener"
              data-testid="manual-shop-link"
            >
              click here to visit our shop
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
