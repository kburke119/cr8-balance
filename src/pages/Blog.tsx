import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SEO from "@/components/common/SEO";
import { siteConfig } from "@/config/site";
import { getBlogPosts, getBlogPost, type BlogPost } from "@/lib/blog";
import { Calendar, ArrowLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function Blog() {
  const [match, params] = useRoute("/blog/:slug");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    const loadContent = async () => {
      setIsLoading(true);
      
      if (match && params?.slug) {
        // Load specific blog post
        const post = await getBlogPost(params.slug);
        setCurrentPost(post);
      } else {
        // Load all blog posts
        const allPosts = await getBlogPosts();
        setPosts(allPosts);
        setCurrentPost(null);
      }
      
      setIsLoading(false);
    };

    loadContent();
  }, [match, params?.slug]);

  if (isLoading) {
    return (
      <div className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-48 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Single blog post view
  if (currentPost) {
    return (
      <>
        <SEO
          title={`${currentPost.title} | Cre8 Balance Blog`}
          description={currentPost.description}
          canonical={`${siteConfig.url}/blog/${currentPost.slug}`}
        />

        <article className="py-16 sm:py-24" data-testid="blog-post">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Button asChild variant="ghost" className="mb-8" data-testid="button-back-to-blog">
                <Link href="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Link>
              </Button>

              <header className="mb-8">
                <div className="flex items-center mb-4">
                  <Badge 
                    variant="secondary" 
                    className="bg-primary/10 text-primary mr-4"
                  >
                    {currentPost.category}
                  </Badge>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {currentPost.date}
                  </div>
                </div>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-4">
                  {currentPost.title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {currentPost.description}
                </p>
              </header>

              <div className="prose prose-lg max-w-none">
                <div dangerouslySetInnerHTML={{ __html: currentPost.content }} />
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex justify-between items-center">
                  <Button asChild variant="outline" data-testid="button-all-posts">
                    <Link href="/blog">
                      View All Posts
                    </Link>
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    Share this article on social media
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </>
    );
  }

  // Blog index view
  return (
    <>
      <SEO
        title="Cannabis Education Blog | Insights & Tips | Cre8 Balance"
        description="Evidence-based cannabis education, wellness tips, and insights for intentional use. Learn about strains, dosing, terpenes, and lifestyle integration."
        canonical={`${siteConfig.url}/blog`}
      />

      <div className="py-16 sm:py-24" data-testid="blog-index">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-6">
              Cannabis Insights
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Evidence-based education, practical tips, and thoughtful perspectives on intentional cannabis use for wellness and lifestyle integration.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No blog posts available yet. Check back soon for new content!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Card 
                  key={post.slug} 
                  className="border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  data-testid={`blog-card-${post.slug}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <Badge 
                        variant="secondary" 
                        className={`${post.category === 'Education' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} text-xs font-medium mr-3`}
                      >
                        {post.category}
                      </Badge>
                      <div className="flex items-center text-muted-foreground text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    
                    <h2 className="text-xl font-heading font-semibold text-charcoal mb-3">
                      {post.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-4 text-sm">
                      {post.description}
                    </p>
                    
                    <Link href={`/blog/${post.slug}`}>
                      <span className="text-primary hover:text-primary/80 font-medium inline-flex items-center transition-colors text-sm">
                        Read article
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <div className="bg-muted/30 rounded-2xl p-8">
              <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">
                Stay Updated
              </h2>
              <p className="text-muted-foreground mb-6">
                Get the latest cannabis education and wellness insights delivered to your inbox.
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-newsletter-signup">
                <Link href="/contact">
                  Subscribe to Newsletter
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
