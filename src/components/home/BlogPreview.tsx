import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const blogPosts = [
  {
    id: "balanced-cannabis-use",
    title: "What Is 'Balanced' Cannabis Use?",
    description: "Explore the principles of intentional cannabis consumption and how to find your personal balance for wellness and lifestyle integration.",
    category: "Education",
    date: "December 15, 2024",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    slug: "balanced-cannabis-use",
  },
  {
    id: "terpenes-101",
    title: "Terpenes 101: Aroma Meets Function",
    description: "Understand how terpenes influence cannabis effects and learn to choose strains based on these aromatic compounds for targeted wellness outcomes.",
    category: "Science",
    date: "December 12, 2024",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
    slug: "terpenes-101",
  },
];

export default function BlogPreview() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-surface via-white to-surface/50" data-testid="blog-preview">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold brand-text-gradient mb-3">
              Latest Insights
            </h2>
            <p className="text-lg text-muted-foreground">
              Evidence-based education for informed cannabis use.
            </p>
          </div>
          <Link href="/blog">
            <span className="hidden sm:flex text-primary hover:text-primary/80 font-medium items-center transition-colors">
              View all posts
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <Card 
              key={post.id} 
              className="section-card rounded-2xl overflow-hidden transition-all duration-300"
              data-testid={`blog-card-${post.id}`}
            >
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-40 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-3">
                  <Badge 
                    variant="secondary" 
                    className={`${post.category === 'Education' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} text-xs font-medium`}
                  >
                    {post.category}
                  </Badge>
                  <span className="text-muted-foreground text-sm ml-3">{post.date}</span>
                </div>
                <h3 className="text-xl font-heading font-semibold text-charcoal mb-3">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {post.description}
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <span className="text-primary hover:text-primary/80 font-medium inline-flex items-center transition-colors">
                    Read article
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </span>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/blog">
            <span className="text-primary hover:text-primary/80 font-medium inline-flex items-center transition-colors">
              View all posts
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
