export interface BlogPost {
  title: string;
  description: string;
  date: string;
  category: string;
  slug: string;
  content: string;
}

// Static blog posts - in a real application, you might fetch these from a CMS or markdown files
const blogPosts: Record<string, BlogPost> = {
  "balanced-cannabis-use": {
    title: "What Is 'Balanced' Cannabis Use?",
    description: "Explore the principles of intentional cannabis consumption and how to find your personal balance for wellness and lifestyle integration.",
    date: "December 15, 2024",
    category: "Education",
    slug: "balanced-cannabis-use",
    content: `
      <div class="prose prose-lg max-w-none">
        <p class="text-xl text-muted-foreground mb-8">In a world where cannabis is becoming increasingly accepted and accessible, the concept of "balanced" cannabis use has emerged as a guiding principle for those seeking to integrate this plant into their wellness routines thoughtfully and sustainably.</p>
        
        <h2 class="text-2xl font-heading font-bold text-charcoal mt-12 mb-6">Defining Balance in Cannabis Consumption</h2>
        <p class="text-muted-foreground mb-6">Balanced cannabis use isn't about consuming a specific amount or following a rigid schedule. Instead, it's about finding a harmonious relationship with cannabis that enhances rather than detracts from your life goals, relationships, and overall well-being.</p>
        
        <h3 class="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">Key Principles of Balanced Use</h3>
        
        <div class="bg-primary/10 rounded-xl p-6 mb-8">
          <h4 class="font-heading font-semibold text-charcoal mb-3">1. Intentionality Over Habit</h4>
          <p class="text-muted-foreground text-sm">Every cannabis session should have a purpose, whether it's for relaxation, creativity, pain relief, or social connection. Moving away from automatic or habitual use allows you to maintain control and awareness of your relationship with the plant.</p>
        </div>
        
        <div class="bg-secondary/10 rounded-xl p-6 mb-8">
          <h4 class="font-heading font-semibold text-charcoal mb-3">2. Enhancement, Not Escape</h4>
          <p class="text-muted-foreground text-sm">Cannabis should amplify positive experiences and support your wellness goals rather than serving as a means to avoid problems or difficult emotions. Balanced users often report that cannabis helps them engage more fully with life rather than disconnect from it.</p>
        </div>
        
        <div class="bg-accent/10 rounded-xl p-6 mb-8">
          <h4 class="font-heading font-semibold text-charcoal mb-3">3. Respect for Individual Tolerance</h4>
          <p class="text-muted-foreground text-sm">Your balanced relationship with cannabis is uniquely yours. Factors like body chemistry, lifestyle, tolerance, and personal goals all influence what balance looks like for each individual.</p>
        </div>
        
        <h2 class="text-2xl font-heading font-bold text-charcoal mt-12 mb-6">Finding Your Personal Balance</h2>
        
        <h3 class="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">Start with Self-Assessment</h3>
        <p class="text-muted-foreground mb-6">Before establishing a cannabis routine, honestly evaluate your current relationship with substances, your wellness goals, and any areas of your life that need attention. Consider questions like:</p>
        
        <ul class="space-y-2 mb-8 text-muted-foreground">
          <li class="flex items-start"><span class="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>What do I hope to achieve through cannabis use?</li>
          <li class="flex items-start"><span class="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>Are there times when I use cannabis to avoid dealing with problems?</li>
          <li class="flex items-start"><span class="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>How does my current use pattern affect my sleep, work, and relationships?</li>
          <li class="flex items-start"><span class="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>Do I feel in control of my consumption habits?</li>
        </ul>
        
        <h3 class="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">Establish Clear Intentions</h3>
        <p class="text-muted-foreground mb-4">For each cannabis session, set a clear intention. This might be:</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Physical Wellness</h4>
            <p class="text-muted-foreground text-sm">Pain relief, better sleep, post-workout recovery</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Mental Clarity</h4>
            <p class="text-muted-foreground text-sm">Enhanced focus for creative projects, meditation support</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Social Connection</h4>
            <p class="text-muted-foreground text-sm">Deeper conversations, shared experiences with friends</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Relaxation</h4>
            <p class="text-muted-foreground text-sm">Stress relief, evening wind-down routines</p>
          </div>
        </div>
        
        <div class="bg-muted/30 rounded-2xl p-8 mt-12 text-center">
          <h3 class="text-2xl font-heading font-bold text-charcoal mb-4">Important Reminder</h3>
          <p class="text-muted-foreground">Remember that balance looks different for everyone. Some people find balance through daily microdosing, others through occasional weekend use, and still others through periodic intensive experiences followed by long breaks. The key is finding what works for your unique circumstances and remaining committed to using cannabis as a tool for enhancement rather than escape.</p>
        </div>
      </div>
    `
  },
  
  "terpenes-101": {
    title: "Terpenes 101: Aroma Meets Function",
    description: "Understand how terpenes influence cannabis effects and learn to choose strains based on these aromatic compounds for targeted wellness outcomes.",
    date: "December 12, 2024",
    category: "Science",
    slug: "terpenes-101",
    content: `
      <div class="prose prose-lg max-w-none">
        <p class="text-xl text-muted-foreground mb-8">When you open a jar of fresh cannabis and inhale its distinctive aroma, you're experiencing terpenes—the aromatic compounds that give cannabis its diverse scents and play a crucial role in the plant's effects.</p>
        
        <h2 class="text-2xl font-heading font-bold text-charcoal mt-12 mb-6">What Are Terpenes?</h2>
        <p class="text-muted-foreground mb-6">Terpenes are organic compounds found throughout nature, responsible for the distinctive scents of many plants, fruits, and herbs. In cannabis, terpenes work synergistically with cannabinoids like THC and CBD in what scientists call the "entourage effect," potentially enhancing or modifying the overall experience.</p>
        
        <h3 class="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">Beyond Cannabis: Terpenes in Nature</h3>
        <p class="text-muted-foreground mb-4">Many terpenes found in cannabis also appear in familiar plants:</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Limonene</h4>
            <p class="text-muted-foreground text-sm">Also found in citrus fruits, providing uplifting, mood-enhancing properties</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Myrcene</h4>
            <p class="text-muted-foreground text-sm">Present in mangoes and lemongrass, known for sedating effects</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Pinene</h4>
            <p class="text-muted-foreground text-sm">Found in pine trees and rosemary, associated with alertness</p>
          </div>
          <div class="border border-border rounded-xl p-4">
            <h4 class="font-semibold text-charcoal mb-2">Linalool</h4>
            <p class="text-muted-foreground text-sm">Found in lavender, known for its calming, anti-anxiety properties</p>
          </div>
        </div>
        
        <h2 class="text-2xl font-heading font-bold text-charcoal mt-12 mb-6">Primary Cannabis Terpenes and Their Effects</h2>
        
        <div class="space-y-6 mb-12">
          <div class="bg-primary/10 border border-primary/20 rounded-xl p-6">
            <h3 class="text-lg font-heading font-semibold text-charcoal mb-3">Myrcene (Earthy, Musky, Herbal)</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Effects</h4>
                <p class="text-muted-foreground">Sedating, muscle-relaxing, pain-relieving</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Best For</h4>
                <p class="text-muted-foreground">Evening use, sleep preparation, chronic pain</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Found In</h4>
                <p class="text-muted-foreground">Granddaddy Purple, Northern Lights</p>
              </div>
            </div>
          </div>
          
          <div class="bg-secondary/10 border border-secondary/20 rounded-xl p-6">
            <h3 class="text-lg font-heading font-semibold text-charcoal mb-3">Limonene (Citrusy, Sweet, Fresh)</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Effects</h4>
                <p class="text-muted-foreground">Mood-elevating, stress-relieving, energizing</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Best For</h4>
                <p class="text-muted-foreground">Depression, anxiety, daytime social activities</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Found In</h4>
                <p class="text-muted-foreground">Super Lemon Haze, Durban Poison</p>
              </div>
            </div>
          </div>
          
          <div class="bg-accent/10 border border-accent/20 rounded-xl p-6">
            <h3 class="text-lg font-heading font-semibold text-charcoal mb-3">Pinene (Pine, Fresh, Earthy)</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Effects</h4>
                <p class="text-muted-foreground">Alertness, memory retention, respiratory opening</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Best For</h4>
                <p class="text-muted-foreground">Focus, studying, outdoor activities</p>
              </div>
              <div>
                <h4 class="font-semibold text-charcoal mb-2">Found In</h4>
                <p class="text-muted-foreground">Jack Herer, Blue Dream</p>
              </div>
            </div>
          </div>
        </div>
        
        <h2 class="text-2xl font-heading font-bold text-charcoal mt-12 mb-6">Choosing Strains Based on Terpenes</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div class="border border-border rounded-xl p-6">
            <h3 class="text-lg font-heading font-semibold text-charcoal mb-4">For Morning Focus and Energy</h3>
            <div class="space-y-3 text-sm">
              <div>
                <span class="font-semibold text-charcoal">Target Terpenes:</span>
                <span class="text-muted-foreground ml-2">Pinene, Limonene, Terpinolene</span>
              </div>
              <div>
                <span class="font-semibold text-charcoal">Avoid:</span>
                <span class="text-muted-foreground ml-2">High Myrcene content (>0.5%)</span>
              </div>
              <div>
                <span class="font-semibold text-charcoal">Look For:</span>
                <span class="text-muted-foreground ml-2">Sativa-dominant strains with citrusy or piney aromas</span>
              </div>
            </div>
          </div>
          
          <div class="border border-border rounded-xl p-6">
            <h3 class="text-lg font-heading font-semibold text-charcoal mb-4">For Evening Relaxation and Sleep</h3>
            <div class="space-y-3 text-sm">
              <div>
                <span class="font-semibold text-charcoal">Target Terpenes:</span>
                <span class="text-muted-foreground ml-2">Myrcene, Linalool, Caryophyllene</span>
              </div>
              <div>
                <span class="font-semibold text-charcoal">Avoid:</span>
                <span class="text-muted-foreground ml-2">High Limonene content in the evening</span>
              </div>
              <div>
                <span class="font-semibold text-charcoal">Look For:</span>
                <span class="text-muted-foreground ml-2">Indica-dominant strains with earthy, floral, or musky aromas</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-muted/30 rounded-2xl p-8 mt-12 text-center">
          <h3 class="text-2xl font-heading font-bold text-charcoal mb-4">Start Your Terpene Journey</h3>
          <p class="text-muted-foreground mb-6">Understanding terpenes opens up a new dimension of cannabis use, allowing for more targeted and personalized experiences. Start paying attention to the scents that attract you in cannabis products—your nose might be guiding you toward the terpene profiles that work best for your unique needs.</p>
          <div class="bg-white rounded-xl p-4 inline-block">
            <p class="text-sm text-muted-foreground"><strong class="text-charcoal">Pro Tip:</strong> Keep notes on your experiences with different terpene profiles to build your personal cannabis knowledge base.</p>
          </div>
        </div>
      </div>
    `
  }
};

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  // Simulate async loading - in a real app, this might fetch from a CMS or file system
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(Object.values(blogPosts));
    }, 100);
  });
};

export const getBlogPost = async (slug: string): Promise<BlogPost | null> => {
  // Simulate async loading - in a real app, this might fetch from a CMS or file system
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(blogPosts[slug] || null);
    }, 100);
  });
};
