import { useEffect } from "react";
import SEO from "@/components/common/SEO";
import Hero from "@/components/home/Hero";
import BenefitsPreview from "@/components/home/BenefitsPreview";
import ContactForm from "@/components/home/ContactForm";
import BlogPreview from "@/components/home/BlogPreview";
import CTASection from "@/components/home/CTASection";
import { siteConfig } from "@/config/site";

export default function Home() {
  useEffect(() => {
    // Handle scrolling to section if there's a hash in the URL
    const hash = window.location.hash.slice(1); // Remove the # symbol
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <SEO
        title="Cre8 Balance - Cannabis, Intentionally | Dispensary • Wellness • Lifestyle"
        description="Education-first dispensary guiding you to better sleep, calmer days, and balanced living. Learn about intentional cannabis use for wellness."
        canonical={`${siteConfig.url}/`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          logo: `${siteConfig.url}/cre8-balance-logo.png`,
          sameAs: siteConfig.socialLinks,
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            availableLanguage: "English"
          }
        }}
      />
      
      <Hero />
      <BenefitsPreview />
      <ContactForm />
      <BlogPreview />
      <CTASection />
    </>
  );
}
