import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "cce6a3b1-311e-4be8-8444-8ffc79be29a2",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Message Received!",
          description: "Thank you for reaching out. We'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Get in Touch | STRA Technologies</title>
        <meta 
          name="description" 
          content="Contact STRA Technologies for inquiries about Stratechgy, Vibebuild, or partnership opportunities. Based in Chennai, India." 
        />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="Get in Touch"
          title="Contact Us"
          description="Have questions about our products or want to collaborate? We'd love to hear from you."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your inquiry..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        className="mt-2 min-h-[150px]"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Card>

                {/* Contact Information */}
                <div className="space-y-8">
                  <Card className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10">
                          <MapPin className="text-accent" size={24} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2">Our Location</h3>
                        <p className="text-muted-foreground">
                          Chennai, India
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8 bg-secondary/30">
                    <h3 className="font-bold text-lg mb-4">About Our Products</h3>
                    <div className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-semibold mb-1">Stratechgy</h4>
                        <p className="text-muted-foreground">
                          For course inquiries and enrollment information
                        </p>
                        <a 
                          href="https://www.stratechgy.in" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          Visit Stratechgy →
                        </a>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Vibebuild</h4>
                        <p className="text-muted-foreground">
                          For app building and platform questions
                        </p>
                        <a 
                          href="https://vibebuild.io" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          Visit Vibebuild →
                        </a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="font-bold text-lg mb-4">Business Inquiries</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Interested in partnerships, collaborations, or have general business questions? 
                      Fill out the contact form and we'll respond within 24-48 hours.
                    </p>
                    <p className="text-muted-foreground text-sm">
                      For immediate updates, follow our founder{" "}
                      <a 
                        href="https://sethira.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-accent hover:underline font-semibold"
                      >
                        Sethira
                      </a>
                      .
                    </p>
                  </Card>
                </div>
              </div>

              <div className="mt-20 max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                  Frequently Asked Questions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(0)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>How do I enroll in Stratechgy courses?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 0 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 0 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        Visit the Stratechgy website directly at{" "}
                        <a 
                          href="https://www.stratechgy.in" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          stratechgy.in
                        </a>{" "}
                        to browse courses and enroll. You can also contact us through this form for 
                        more information.
                      </p>
                    )}
                  </Card>

                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(1)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>Can I try Vibebuild before committing?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 1 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 1 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        Yes! Visit{" "}
                        <a 
                          href="https://vibebuild.io" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          vibebuild.io
                        </a>{" "}
                        to learn more about trial options and getting started with the platform.
                      </p>
                    )}
                  </Card>

                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(2)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>Do you offer corporate training?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 2 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 2 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        Yes, we provide customized corporate training programs for teams. Use the 
                        contact form above and mention "corporate training" in your message.
                      </p>
                    )}
                  </Card>

                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(3)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>What's your response time?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 3 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 3 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        We typically respond to inquiries within 24-48 hours during business days. 
                        For urgent matters, please mention it in your message.
                      </p>
                    )}
                  </Card>

                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(4)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>Are the courses suitable for beginners?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 4 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 4 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        Absolutely! Stratechgy courses are designed for all levels, from complete 
                        beginners to professionals looking to upskill. Each course clearly indicates 
                        its level.
                      </p>
                    )}
                  </Card>

                  <Card 
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => toggleFaq(5)}
                  >
                    <div className="flex items-center justify-between">
                      <h3>Can I build mobile apps with Vibebuild?</h3>
                      <ChevronDown 
                        className={`text-accent transition-transform duration-200 flex-shrink-0 ml-2 ${openFaqIndex === 5 ? 'rotate-180' : ''}`}
                        size={20}
                      />
                    </div>
                    {openFaqIndex === 5 && (
                      <p className="text-sm text-muted-foreground mt-3">
                        Vibebuild focuses on web applications with responsive designs that work great 
                        on mobile devices. Visit the website for the latest features and capabilities.
                      </p>
                    )}
                  </Card>
                </div>
              </div>

              <div className="mt-16 bg-secondary/30 rounded-lg p-8 md:p-12 text-center max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
                <p className="text-muted-foreground mb-6">
                  We're here to help! Fill out the contact form above or reach out to us directly 
                  through our product websites. We look forward to hearing from you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://www.stratechgy.in" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">Visit Stratechgy</Button>
                  </a>
                  <a href="https://vibebuild.io" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">Visit Vibebuild</Button>
                  </a>
                  <a href="https://sethira.com" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">Visit Sethira.com</Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
