import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/components/common/SEO";
import NewsletterBar from "@/components/common/NewsletterBar";
import { siteConfig } from "@/config/site";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Users, Leaf, Heart, Eye } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "",
    experience: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.interest) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual contact form submission endpoint
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast({
        title: "Thank You!",
        description: "We've received your request and will contact you within 24 hours to discuss your cannabis wellness journey.",
      });
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        interest: "",
        experience: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit your request. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Us | Get Cannabis Guidance & Support | Cre8 Balance"
        description="Contact Cre8 Balance for cannabis guidance, product questions, and wellness consultation. Located in [City]. Expert support for intentional cannabis use."
        canonical={`${siteConfig.url}/contact`}
      />

      <div className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-charcoal mb-6">
              Start Your Cannabis Wellness Journey
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get personalized guidance from our cannabis wellness experts. Complete the form below and we'll contact you within 24 hours to discuss your goals and recommend the perfect approach for your lifestyle.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Lead Gen Form */}
              <div className="lg:col-span-2">
                <Card className="border-2 border-gray-200 rounded-3xl shadow-lg bg-white">
                  <CardContent className="p-8 lg:p-10">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-heading font-bold text-charcoal mb-3">
                        Free Cannabis Consultation
                      </h2>
                      <p className="text-muted-foreground">
                        Let's find the right cannabis products and approach for your wellness goals
                      </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                      {/* Name Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName" className="font-medium text-charcoal">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                            data-testid="input-first-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName" className="font-medium text-charcoal">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                            data-testid="input-last-name"
                          />
                        </div>
                      </div>
                      
                      {/* Contact Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email" className="font-medium text-charcoal">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                            data-testid="input-email"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone" className="font-medium text-charcoal">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                            placeholder="(555) 123-4567"
                            data-testid="input-phone"
                          />
                        </div>
                      </div>
                      
                      {/* Interest Selection */}
                      <div>
                        <Label className="font-medium text-charcoal">What are you most interested in? *</Label>
                        <Select value={formData.interest} onValueChange={(value) => handleSelectChange('interest', value)}>
                          <SelectTrigger className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg">
                            <SelectValue placeholder="Select your primary interest" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sleep">Better Sleep & Relaxation</SelectItem>
                            <SelectItem value="stress">Stress Relief & Anxiety Management</SelectItem>
                            <SelectItem value="focus">Focus & Productivity</SelectItem>
                            <SelectItem value="recovery">Post-Workout Recovery</SelectItem>
                            <SelectItem value="social">Social & Recreational Use</SelectItem>
                            <SelectItem value="pain">Pain Management</SelectItem>
                            <SelectItem value="general">General Wellness</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Experience Level */}
                      <div>
                        <Label className="font-medium text-charcoal">Cannabis Experience Level</Label>
                        <Select value={formData.experience} onValueChange={(value) => handleSelectChange('experience', value)}>
                          <SelectTrigger className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg">
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Complete Beginner</SelectItem>
                            <SelectItem value="some">Some Experience</SelectItem>
                            <SelectItem value="experienced">Experienced User</SelectItem>
                            <SelectItem value="expert">Very Experienced</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Additional Message */}
                      <div>
                        <Label htmlFor="message" className="font-medium text-charcoal">Additional Information</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="mt-2 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                          placeholder="Tell us more about your goals, any specific questions, or what you hope to achieve..."
                          data-testid="textarea-message"
                        />
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-black hover:bg-black/90 text-white py-4 text-lg font-semibold rounded-lg shadow-lg border-2 border-black"
                        data-testid="button-submit-contact"
                      >
                        {isSubmitting ? "Submitting..." : "Get My Free Consultation"}
                      </Button>
                      
                      <p className="text-sm text-muted-foreground text-center">
                        * We'll contact you within 24 hours. Your information is completely confidential.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Benefits & Trust Signals */}
              <div className="space-y-6">
                <Card className="border border-border rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-charcoal mb-4 flex items-center">
                      <Users className="w-5 h-5 text-primary mr-2" />
                      Why Choose Cre8 Balance?
                    </h3>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-start">
                        <Leaf className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Expert-curated products for your specific needs</span>
                      </div>
                      <div className="flex items-start">
                        <Heart className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Personalized wellness approach</span>
                      </div>
                      <div className="flex items-start">
                        <Eye className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Education-first philosophy</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-charcoal mb-4">
                      Contact Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <Mail className="w-4 h-4 text-primary mt-1 mr-3" />
                        <div>
                          <p className="font-medium text-charcoal text-sm">Email</p>
                          <a href="mailto:hello@cre8balance.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                            hello@cre8balance.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Phone className="w-4 h-4 text-primary mt-1 mr-3" />
                        <div>
                          <p className="font-medium text-charcoal text-sm">Phone</p>
                          <a href="tel:+1555123456" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                            (555) 123-4567
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-border rounded-2xl bg-primary/5">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-charcoal mb-3">
                      100% Confidential
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Your privacy matters. All consultations are completely confidential and HIPAA-compliant for medical patients.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsletterBar />
    </>
  );
}
