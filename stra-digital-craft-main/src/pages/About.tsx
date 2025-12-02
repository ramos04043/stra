import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Target, Lightbulb, Zap } from "lucide-react";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About STRA Technologies | AI Education & No-Code Chennai</title>
        <meta 
          name="description" 
          content="Discover STRA Technologies in Chennai: AI-powered EdTech with Stratechgy for digital marketing training and Vibebuild for no-code apps. Mission-driven innovation and practical learning for all."
        />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="About Us"
          title="Technology Meets Education"
          description="Founded in Chennai, India, STRA Technologies is on a mission to democratize technology through AI-powered education and no-code innovation."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Who We Are</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  STRA Technologies is a technology and education company based in Chennai, India. 
                  We are the parent company behind two innovative ventures: Stratechgy, an EdTech 
                  platform focused on digital marketing and AI education, and Vibebuild, an AI-assisted 
                  no-code app builder.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our approach combines cutting-edge artificial intelligence with practical, hands-on 
                  learning experiences. We believe in building in public, delivering real outcomes, 
                  and empowering individuals and businesses to thrive in the digital age.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Target className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    Empower the next generation with AI-first education and no-code tools
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Lightbulb className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Our Vision</h3>
                  <p className="text-sm text-muted-foreground">
                    A world where technology is accessible to everyone, regardless of technical background
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Zap className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Our Values</h3>
                  <p className="text-sm text-muted-foreground">
                    Innovation, practical outcomes, transparency, and continuous learning
                  </p>
                </Card>
              </div>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12 mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">What Sets Us Apart</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">•</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">AI-First Philosophy:</strong> We integrate artificial 
                      intelligence into everything we build, from educational content to app development tools.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">•</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Practical Focus:</strong> Our courses and products 
                      emphasize real-world applications with live projects and hands-on experience.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">•</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Build in Public:</strong> We believe in transparency 
                      and sharing our journey, challenges, and learnings with the community.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">•</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">No-Code Revolution:</strong> We're making app 
                      development accessible to non-technical founders and teams through intuitive tools.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Ecosystem</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-3">Education First</h3>
                    <p className="text-muted-foreground mb-4">
                      Through Stratechgy, we provide comprehensive courses in digital marketing, 
                      AI, and automation. Our curriculum is constantly updated to reflect the 
                      latest industry trends and technologies.
                    </p>
                    <p className="text-muted-foreground">
                      Students and professionals gain hands-on experience with live projects, 
                      ensuring they're job-ready from day one.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-xl font-bold mb-3">Innovation Through Tools</h3>
                    <p className="text-muted-foreground mb-4">
                      Vibebuild represents our commitment to democratizing app development. 
                      We believe great ideas shouldn't be limited by technical barriers.
                    </p>
                    <p className="text-muted-foreground">
                      Our AI-powered platform empowers founders, entrepreneurs, and teams to 
                      build, test, and launch applications at unprecedented speed.
                    </p>
                  </Card>
                </div>
              </div>

              <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Commitment</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Quality Education</h3>
                    <p className="opacity-90 mb-4">
                      We're committed to providing world-class education that's accessible, 
                      practical, and results-oriented. Every course is designed with career 
                      outcomes in mind.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Continuous Innovation</h3>
                    <p className="opacity-90 mb-4">
                      Technology evolves rapidly, and so do we. We continuously update our 
                      products and courses to stay ahead of industry trends.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Community Building</h3>
                    <p className="opacity-90 mb-4">
                      We foster a vibrant community of learners, builders, and innovators who 
                      support and learn from each other.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">Ethical AI Use</h3>
                    <p className="opacity-90 mb-4">
                      We believe in responsible AI development and education, ensuring our 
                      tools and teachings promote ethical use of artificial intelligence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-16 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Based in Chennai, India</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  From the heart of India's tech hub, we're building global solutions that 
                  empower people worldwide. Our Chennai roots keep us grounded while our 
                  vision remains global.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
