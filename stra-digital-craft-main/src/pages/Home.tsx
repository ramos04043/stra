import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Rocket, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>STRA Technologies - AI, Education & No-Code Innovation</title>
        <meta 
          name="description" 
          content="STRA Technologies is a technology and education company based in Chennai, India. Parent company of Stratechgy EdTech platform and Vibebuild AI app builder." 
        />
        <meta name="google-site-verification" content="pm5__JcVxMshE5b2jwr9F_E0uHACDnPHlGDMcF96IX4" />
        <meta property="og:title" content="STRA Technologies - AI, Education & No-Code Innovation" />
        <meta property="og:description" content="Building the future with AI-driven education and no-code innovation through Stratechgy and Vibebuild." />
        <meta name="twitter:title" content="STRA Technologies" />
        <meta name="twitter:description" content="AI-driven education and no-code innovation." />
        {/* Removed injected keyframes from Helmet to restore original code */}
      </Helmet>

      <main>
        <Hero
          subtitle="Technology & Education"
          title="Building the Future with AI"
          description="STRA Technologies is the parent company behind Stratechgy and Vibebuild, pioneering AI-driven education and no-code innovation."
          ctaText="Explore Our Products"
          ctaLink="/products"
        />

        {/* Values Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg md:text-xl text-muted-foreground">
                We empower individuals and businesses through cutting-edge technology, 
                practical education, and AI-first solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <Brain className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">AI-First Approach</h3>
                <p className="text-muted-foreground">
                  We leverage artificial intelligence to create smarter, more efficient solutions.
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <Rocket className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation Driven</h3>
                <p className="text-muted-foreground">
                  Constantly pushing boundaries with no-code tools and automation.
                </p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <Users className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">Practical Education</h3>
                <p className="text-muted-foreground">
                  Real-world skills through hands-on projects and live learning experiences.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Products Preview */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Products</h2>
              <p className="text-lg md:text-xl text-muted-foreground">
                Three powerful platforms transforming education, app development, and freelance hiring.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <ProductCard
                name="Stratechgy"
                tagline="EdTech Platform"
                description="Master digital marketing, AI, and automation with practical, project-based learning designed for real-world success."
                detailLink="/products/stratechgy"
                externalLink="https://www.stratechgy.in"
                features={[
                  "Live project-based courses",
                  "Digital marketing & AI training",
                  "For students and professionals",
                ]}
              />

              <ProductCard
                name="Vibebuild"
                tagline="AI No-Code Builder"
                description="Build powerful applications without code using AI assistance. Perfect for founders and teams who want to move fast."
                detailLink="/products/vibebuild"
                externalLink="https://vibebuild.io"
                features={[
                  "AI-powered app generation",
                  "No-code visual builder",
                  "Rapid prototyping & deployment",
                ]}
              />
              
              <ProductCard
                name="GigsDo"
                tagline="Smart Freelance Marketplace"
                description="Connect with top freelancers and find perfect projects using AI-powered matching. Streamlined hiring for clients and freelancers."
                detailLink="/products/gigsdo"
                externalLink="https://gigs.do/"
                features={[
                  "AI-powered freelancer matching",
                  "Seamless project posting",
                  "Smart project recommendations",
                ]}
              />
            </div>
          </div>
        </section>

        {/* Why Choose STRA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
                Why STRA Technologies?
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-12 text-center">
                We're not just another tech company. We're building the tools and education 
                that power the next generation of digital innovators.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Real-World Focus</h3>
                    <p className="opacity-90">
                      Every course, every tool, and every feature is designed with practical 
                      application in mind. We don't teach theory—we teach skills that get results.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">AI at the Core</h3>
                    <p className="opacity-90">
                      Artificial intelligence isn't just a buzzword for us—it's integrated into 
                      everything we build, from course content to app development tools.
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Built for Everyone</h3>
                    <p className="opacity-90">
                      Whether you're a student starting your career, a professional upskilling, 
                      or a founder building a startup, our platforms are designed for you.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Transparency First</h3>
                    <p className="opacity-90">
                      We believe in building in public, sharing our journey, and creating a 
                      community around honest learning and growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Powered by Modern Technology
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground">
                We leverage cutting-edge tools and frameworks to deliver exceptional experiences.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                "Artificial Intelligence",
                "Cloud Infrastructure",
                "No-Code Platforms",
                "Modern Web Tech",
                "Automation Tools",
                "Analytics & Data",
                "API Integration",
                "Mobile-First Design"
              ].map((tech) => (
                <Card key={tech} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <p className="font-semibold">{tech}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold text-accent mb-2">2020</div>
                  <p className="text-muted-foreground">Founded in Chennai</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-accent mb-2">3</div>
                  <p className="text-muted-foreground">Innovative Products</p>
                </div>
                <AnimatedPercentage />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <Card className="max-w-4xl mx-auto p-12 text-center hero-gradient text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Join thousands of learners and builders who are transforming their careers 
                and bringing their ideas to life with STRA Technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/products">
                  <Button size="lg" variant="secondary">
                    Explore Products
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 border border-primary-foreground">
                    Get in Touch
                  </Button>
                </Link>

              </div>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
};

const AnimatedPercentage = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(percentage * 100));
      
      if (percentage < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    if (isVisible) {
      requestAnimationFrame(animateCount);
    }
  }, [isVisible]);

  return (
    <div ref={elementRef}>
      <div className="text-5xl font-bold text-accent mb-2">{count}%</div>
      <p className="text-muted-foreground">AI-First Approach</p>
    </div>
  );
};

export default Home;
