import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Users, Leaf, Heart, Eye } from "lucide-react";

export default function ContactForm() {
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
      // TODO: Replace with actual form submission to backend or service
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast({
        title: "Thank You!",
        description: "Your consultation request has been submitted. We'll contact you within 24 hours.",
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
        description: "Failed to submit your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-8 sm:py-12 bg-gradient-to-br from-white via-surface to-white" data-testid="contact-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold brand-text-gradient mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get personalized guidance from our cannabis wellness experts. Schedule your free consultation to discover how intentional cannabis use can enhance your wellness routine.
          </p>
        </div>

        {/* Form Section */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Lead Gen Form */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-gray-200 rounded-3xl shadow-lg bg-white">
                <CardContent className="p-8 lg:p-10">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-heading font-bold text-charcoal mb-3">
                      Free Cannabis Consultation
                    </h3>
                    <p className="text-muted-foreground">
                      Tell us about your wellness goals and we'll create a personalized plan just for you.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-sm font-medium text-charcoal">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                          data-testid="input-first-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-sm font-medium text-charcoal">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>

                    {/* Contact Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-charcoal">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-charcoal">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    {/* Interest & Experience */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-charcoal">
                          Primary Interest *
                        </Label>
                        <Select value={formData.interest} onValueChange={(value) => handleSelectChange('interest', value)}>
                          <SelectTrigger className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg" data-testid="select-interest">
                            <SelectValue placeholder="Select your main goal" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sleep">Better Sleep</SelectItem>
                            <SelectItem value="stress">Stress Relief</SelectItem>
                            <SelectItem value="pain">Pain Management</SelectItem>
                            <SelectItem value="focus">Focus & Creativity</SelectItem>
                            <SelectItem value="recreation">Recreation & Social</SelectItem>
                            <SelectItem value="general">General Wellness</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-charcoal">
                          Experience Level
                        </Label>
                        <Select value={formData.experience} onValueChange={(value) => handleSelectChange('experience', value)}>
                          <SelectTrigger className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg" data-testid="select-experience">
                            <SelectValue placeholder="Select your experience" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">New to Cannabis</SelectItem>
                            <SelectItem value="occasional">Occasional User</SelectItem>
                            <SelectItem value="regular">Regular User</SelectItem>
                            <SelectItem value="experienced">Very Experienced</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-charcoal">
                        Tell us more about your wellness goals
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="What specific wellness challenges are you hoping to address? Any current medications or health conditions we should know about?"
                        className="mt-1 border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg resize-none"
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

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Benefits */}
              <Card className="border border-border rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardContent className="p-6">
                  <h3 className="text-lg font-heading font-semibold text-charcoal mb-4">
                    What to Expect
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Heart className="w-4 h-4 text-primary mt-1 mr-3 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        Personalized wellness plan based on your goals
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Leaf className="w-4 h-4 text-primary mt-1 mr-3 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        Product recommendations for your needs
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Eye className="w-4 h-4 text-primary mt-1 mr-3 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        Dosage guidance and consumption methods
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Users className="w-4 h-4 text-primary mt-1 mr-3 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        Ongoing support from our wellness team
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="border border-border rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-heading font-semibold text-charcoal mb-4">
                    Get In Touch
                  </h3>
                  <div className="space-y-4">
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
    </section>
  );
}