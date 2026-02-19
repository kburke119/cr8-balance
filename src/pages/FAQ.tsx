import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";

const faqs = [
  {
    id: "onset-times",
    question: "How long does it take for cannabis to take effect?",
    answer: "Onset times vary by consumption method: Smoking/vaping (1-5 minutes), sublingual tinctures (15-45 minutes), edibles (30 minutes to 2 hours), topicals (15-45 minutes for localized effects). Always wait for full effects before consuming more."
  },
  {
    id: "dosing-basics",
    question: "What does 'start low, go slow' mean?",
    answer: "Begin with the lowest recommended dose (2.5mg THC for edibles, 1-2 puffs for smoking). Wait for full effects before increasing. For edibles, wait at least 2 hours. For smoking/vaping, wait 15-30 minutes. Individual tolerance varies greatly."
  },
  {
    id: "thc-vs-cbd",
    question: "What's the difference between THC and CBD?",
    answer: "THC (tetrahydrocannabinol) produces psychoactive effects ('high') and helps with pain, appetite, and sleep. CBD (cannabidiol) is non-psychoactive and supports anxiety relief, inflammation reduction, and general wellness. Many products combine both for balanced effects."
  },
  {
    id: "drug-interactions",
    question: "Can cannabis interact with medications?",
    answer: "Yes, cannabis can interact with certain medications, especially blood thinners, seizure medications, and sedatives. Always consult your healthcare provider before using cannabis if you take any medications or have medical conditions. This information is educational, not medical advice."
  },
  {
    id: "tolerance-breaks",
    question: "What is a tolerance break and when should I take one?",
    answer: "A tolerance break (T-break) is temporarily stopping cannabis use to reset your body's sensitivity. Consider a break if you need increasingly higher doses for the same effects. Typical breaks range from 48 hours to several weeks. Consult a healthcare professional for personalized guidance."
  },
  {
    id: "storage",
    question: "How should I store cannabis products?",
    answer: "Store in cool, dark, dry places away from children and pets. Use airtight containers for flower, keep edibles in original packaging, store tinctures upright. Avoid extreme temperatures and direct sunlight. Most products maintain potency for 6-12 months when stored properly."
  },
  {
    id: "first-time-use",
    question: "I'm new to cannabis. Where should I start?",
    answer: "Start with CBD-dominant products or low-dose (2.5mg) THC edibles. Choose a comfortable, safe environment with trusted people. Have snacks and water available. Avoid alcohol and other substances. Plan to stay home and have no responsibilities for 4-6 hours."
  },
  {
    id: "driving-safety",
    question: "When is it safe to drive after using cannabis?",
    answer: "Never drive under the influence of cannabis. THC can impair coordination, reaction time, and judgment. Wait at least 3-4 hours after smoking/vaping and 6-8 hours after edibles before driving, though impairment can last longer. Use rideshare, public transit, or designated drivers."
  },
  {
    id: "workplace-testing",
    question: "Will cannabis use show up on drug tests?",
    answer: "Yes, THC can be detected in drug tests for days to weeks depending on frequency of use, metabolism, and test type. CBD products may contain trace THC that could trigger positive results. Check your workplace policies and consider this when using cannabis products."
  },
  {
    id: "legal-compliance",
    question: "What are the legal requirements for cannabis use?",
    answer: "You must be 21+ or a qualified medical patient. Cannabis is legal for adult use in many states but remains federally illegal. Follow local laws regarding possession limits, consumption locations, and transportation. Never cross state lines with cannabis products."
  }
];

export default function FAQ() {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Cannabis FAQ & Safety | Dosing, Effects & Legal Info | Cre8 Balance"
        description="Get answers to common cannabis questions about dosing, onset times, safety, drug interactions, and legal compliance. Educational resource for responsible use."
        canonical={`${siteConfig.url}/faq`}
      />

      <div className="py-12 sm:py-16 bg-gradient-to-br from-surface via-white to-surface/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-1 mb-4">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <div className="w-8 h-1 bg-secondary rounded-full"></div>
              <div className="w-8 h-1 bg-accent rounded-full"></div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold brand-text-gradient mb-4">
              FAQ & Safety
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Common questions about cannabis use, safety guidelines, and important legal information for responsible consumption.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
              {faqs.map((faq) => (
                <AccordionItem 
                  key={faq.id} 
                  value={faq.id}
                  className="section-card rounded-2xl px-6 data-[state=open]:bg-surface/50 transition-all duration-300"
                  data-testid={`faq-item-${faq.id}`}
                >
                  <AccordionTrigger className="text-left font-heading font-medium text-base hover:text-primary py-4 leading-snug">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 text-sm leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-12 space-y-6">
            <div className="section-card rounded-2xl p-6 text-center">
              <h2 className="text-xl font-heading font-bold brand-text-gradient mb-4">
                Important Safety Reminders
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
                <div>
                  <h3 className="font-heading font-medium text-charcoal mb-2 text-sm">Legal Compliance</h3>
                  <ul className="text-muted-foreground text-xs space-y-1">
                    <li>• For adults 21+ and qualified medical patients only</li>
                    <li>• Follow local possession and consumption laws</li>
                    <li>• Do not cross state lines with cannabis</li>
                    <li>• Keep products in original packaging when traveling</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading font-medium text-charcoal mb-2 text-sm">Safety First</h3>
                  <ul className="text-muted-foreground text-xs space-y-1">
                    <li>• Never drive under the influence</li>
                    <li>• Keep away from children and pets</li>
                    <li>• Don't mix with alcohol or other substances</li>
                    <li>• Have a sober companion for first-time use</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="section-card rounded-2xl p-6 text-center">
              <h2 className="text-xl font-heading font-bold brand-text-gradient mb-3">
                Medical Disclaimer
              </h2>
              <div className="text-muted-foreground space-y-2 max-w-2xl mx-auto text-sm">
                <p>
                  This content is for educational purposes only and does not constitute medical advice. Cannabis affects everyone differently and may not be suitable for all individuals.
                </p>
                <p>
                  <strong className="text-foreground">Always consult with your healthcare professional</strong> before using cannabis, especially if you have medical conditions, take medications, are pregnant or breastfeeding, or have a history of substance abuse.
                </p>
                <p>
                  If you experience adverse effects, discontinue use and seek medical attention if necessary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
