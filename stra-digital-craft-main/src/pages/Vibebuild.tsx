import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Layers, Rocket, ExternalLink } from "lucide-react";

const Vibebuild = () => {
  return (
    <>
      <Helmet>
        <title>Vibebuild | AI-Powered No-Code App Builder for Founders</title>
        <meta 
          name="description" 
          content="Build apps fast without coding using Vibebuild's AI-assisted no-code platform. Perfect for founders and teams needing rapid prototyping and full deployment." 
        />
        <meta name="keywords" content="AI no-code app builder, No-code app development, AI-assisted app builder, Rapid MVP development, Vibebuild, no-code platform, AI app generation, visual builder, founders app builder" />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="AI No-Code Platform"
          title="Vibebuild"
          description="Build powerful applications without code using AI assistance. Perfect for founders and teams who want to move fast."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About Vibebuild</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Vibebuild is an AI-assisted no-code app builder that empowers founders and teams to 
                  create applications without writing a single line of code. By combining artificial 
                  intelligence with intuitive visual tools, Vibebuild makes app development accessible 
                  to everyone.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're validating an idea, building an MVP, or launching a full product, 
                  Vibebuild accelerates your development process while maintaining professional quality 
                  and functionality.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Zap className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">AI-Powered</h3>
                  <p className="text-sm text-muted-foreground">
                    Let AI handle the heavy lifting of app generation
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Layers className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">No-Code</h3>
                  <p className="text-sm text-muted-foreground">
                    Visual builder - no programming required
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Rocket className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">Ship Fast</h3>
                  <p className="text-sm text-muted-foreground">
                    From idea to deployment in record time
                  </p>
                </Card>
              </div>

              <Card className="p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Key Features</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">AI-Powered Generation</h3>
                    <p className="text-muted-foreground">
                      Describe your app in plain language and watch as AI generates the structure, 
                      components, and functionality automatically.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Visual No-Code Builder</h3>
                    <p className="text-muted-foreground">
                      Drag, drop, and customize with an intuitive interface. Make changes visually 
                      without touching any code.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Rapid Prototyping</h3>
                    <p className="text-muted-foreground">
                      Test ideas quickly, iterate fast, and validate concepts before investing heavily 
                      in development resources.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Full Deployment</h3>
                    <p className="text-muted-foreground">
                      Deploy your apps to production with built-in hosting and infrastructure management.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 md:p-12 bg-secondary/30">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Who Is Vibebuild For?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Non-Technical Founders:</strong> Build your 
                      startup's first product without hiring developers.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Small Teams:</strong> Move faster and validate 
                      ideas before committing to full development.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Agencies:</strong> Deliver client projects 
                      more efficiently with AI-assisted development.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Entrepreneurs:</strong> Test multiple ideas 
                      quickly to find product-market fit.
                    </span>
                  </li>
                </ul>
              </Card>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">How Vibebuild Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">1</div>
                    <h3 className="font-bold mb-2">Describe Your Idea</h3>
                    <p className="text-sm text-muted-foreground">
                      Tell our AI what you want to build in plain language
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">2</div>
                    <h3 className="font-bold mb-2">AI Generates Structure</h3>
                    <p className="text-sm text-muted-foreground">
                      Watch as AI creates your app's foundation and components
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">3</div>
                    <h3 className="font-bold mb-2">Customize Visually</h3>
                    <p className="text-sm text-muted-foreground">
                      Use drag-and-drop tools to refine and perfect your app
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">4</div>
                    <h3 className="font-bold mb-2">Deploy & Launch</h3>
                    <p className="text-sm text-muted-foreground">
                      Push to production with one click and start using your app
                    </p>
                  </Card>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Use Cases</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">MVP Development</h3>
                    <p className="text-muted-foreground mb-4">
                      Build a minimum viable product to test your idea with real users before 
                      committing to full development. Validate concepts quickly and cost-effectively.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Launch in days, not months
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Test with real users
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Iterate based on feedback
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Internal Tools</h3>
                    <p className="text-muted-foreground mb-4">
                      Create custom internal applications for your team—dashboards, admin panels, 
                      workflow tools, and more—without hiring developers.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Boost team productivity
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Custom to your needs
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Easy to maintain
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Client Projects</h3>
                    <p className="text-muted-foreground mb-4">
                      Agencies and consultants can deliver client projects faster with AI-assisted 
                      development, increasing capacity and profitability.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Faster turnaround
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Higher margins
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Happy clients
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">SaaS Products</h3>
                    <p className="text-muted-foreground mb-4">
                      Launch software-as-a-service products without a technical co-founder. Build, 
                      iterate, and scale your SaaS business efficiently.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        No technical co-founder needed
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Full feature control
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Scale with demand
                      </li>
                    </ul>
                  </Card>
                </div>
              </div>

              <Card className="p-8 md:p-12 bg-accent/5 border-accent mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">The Vibebuild Advantage</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-lg mb-2">Speed to Market</h3>
                      <p className="text-muted-foreground">
                        What traditionally takes months can now be accomplished in days or weeks. 
                        Test ideas quickly and iterate based on real feedback.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Cost Effective</h3>
                      <p className="text-muted-foreground">
                        Eliminate expensive developer costs while maintaining professional quality. 
                        Perfect for bootstrapped startups and small teams.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Full Control</h3>
                      <p className="text-muted-foreground">
                        Maintain complete ownership and control of your applications. Make changes 
                        whenever you want without waiting for developer availability.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Scalable Infrastructure</h3>
                      <p className="text-muted-foreground">
                        Built on modern cloud infrastructure that scales automatically as your 
                        user base grows. No infrastructure management required.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Perfect For Non-Technical Founders
                </h2>
                <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                  You don't need to know how to code to build a successful product. Vibebuild 
                  empowers you to focus on your vision while AI handles the technical complexity.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-bold mb-2">No Coding Required</h3>
                    <p className="text-sm text-muted-foreground">
                      Visual interface and AI assistance mean you never have to write code
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Learn As You Build</h3>
                    <p className="text-sm text-muted-foreground">
                      Gain understanding of app development principles while creating
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Professional Results</h3>
                    <p className="text-sm text-muted-foreground">
                      Create apps that look and work like professionally developed products
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <a href="https://vibebuild.io" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group">
                    Visit Vibebuild Website
                    <ExternalLink className="ml-2 group-hover:scale-110 transition-transform" size={20} />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Vibebuild;
