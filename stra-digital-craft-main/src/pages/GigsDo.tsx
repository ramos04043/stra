import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Zap, Search, ExternalLink } from "lucide-react";

const GigsDo = () => {
  return (
    <>
      <Helmet>
        <title>GigsDo - Smart Freelance Marketplace | STRA Technologies</title>
        <meta 
          name="description" 
          content="GigsDo is an AI-powered freelance marketplace that connects clients with top freelancers efficiently. Smart matching and fast hiring workflow." 
        />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="Smart Freelance Marketplace"
          title="GigsDo"
          description="Connect with top freelancers efficiently using AI-powered matching technology."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About GigsDo</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  GigsDo is an AI-powered freelance marketplace that revolutionizes how clients connect with 
                  top freelancers. By leveraging artificial intelligence, GigsDo streamlines the hiring 
                  process and ensures perfect project matches, saving time and improving outcomes for both 
                  clients and freelancers.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're looking for a designer, developer, marketer, or any other type of freelancer, 
                  GigsDo's smart matching algorithm identifies the best candidates based on your project 
                  requirements, budget, and timeline.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Zap className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">AI Matching</h3>
                  <p className="text-sm text-muted-foreground">
                    Intelligent algorithms match projects with ideal freelancers
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Search className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">Seamless Posting</h3>
                  <p className="text-sm text-muted-foreground">
                    Post projects quickly with intuitive forms
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Users className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">Fast Hiring</h3>
                  <p className="text-sm text-muted-foreground">
                    Get matched with qualified freelancers in record time
                  </p>
                </Card>
              </div>

              <Card className="p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Key Features</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">AI-Powered Freelancer Matching</h3>
                    <p className="text-muted-foreground">
                      Our proprietary algorithm analyzes project requirements, freelancer skills, past 
                      performance, and client preferences to suggest the most compatible matches.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Seamless Project Posting</h3>
                    <p className="text-muted-foreground">
                      Create detailed project listings with ease using our intuitive forms. Simply describe 
                      your project, set your budget, and define your timeline.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Fast & Reliable Hiring Workflow</h3>
                    <p className="text-muted-foreground">
                      From posting to hiring, our streamlined process ensures you can find and engage the 
                      right freelancer quickly, with built-in communication and project management tools.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 md:p-12 bg-secondary/30">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Who Is GigsDo For?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Business Owners:</strong> Find reliable freelancers 
                      for ongoing projects or one-time tasks without the overhead of full-time hires.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Startups:</strong> Access specialized talent on 
                      demand to fill skill gaps and accelerate development.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Marketers & Agencies:</strong> Scale your team 
                      quickly for campaign surges or specialized projects.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">→</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Freelancers:</strong> Discover relevant projects 
                      that match your skills and preferences, increasing your chances of success.
                    </span>
                  </li>
                </ul>
              </Card>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">How GigsDo Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">1</div>
                    <h3 className="font-bold mb-2">Post Your Project</h3>
                    <p className="text-sm text-muted-foreground">
                      Describe your project needs, budget, and timeline
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">2</div>
                    <h3 className="font-bold mb-2">AI Analysis</h3>
                    <p className="text-sm text-muted-foreground">
                      Our algorithms analyze and categorize your requirements
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">3</div>
                    <h3 className="font-bold mb-2">Smart Matching</h3>
                    <p className="text-sm text-muted-foreground">
                      Receive curated freelancer suggestions instantly
                    </p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-accent mb-3">4</div>
                    <h3 className="font-bold mb-2">Hire & Collaborate</h3>
                    <p className="text-sm text-muted-foreground">
                      Connect, communicate, and manage your project in one place
                    </p>
                  </Card>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">For Clients</h3>
                    <p className="text-muted-foreground mb-4">
                      Save time and reduce risk with our AI-powered matching system that connects you 
                      with vetted freelancers who are the right fit for your project.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Faster hiring process
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Better quality matches
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Reduced project risk
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">For Freelancers</h3>
                    <p className="text-muted-foreground mb-4">
                      Discover relevant projects that match your skills and preferences, increasing your 
                      chances of winning work and delivering successful outcomes.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Smarter project discovery
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Higher success rates
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">→</span>
                        Streamlined workflow tools
                      </li>
                    </ul>
                  </Card>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Within the STRA Technologies Ecosystem
                </h2>
                <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                  GigsDo complements our other platforms by connecting businesses with the talent they 
                  need to bring their ideas to life, whether they're learning new skills on Stratechgy 
                  or building products with Vibebuild.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-accent mb-2">Learn</div>
                    <p className="text-sm text-muted-foreground">
                      Acquire skills on Stratechgy
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-accent mb-2">Build</div>
                    <p className="text-sm text-muted-foreground">
                      Create with Vibebuild
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-accent mb-2">Hire</div>
                    <p className="text-sm text-muted-foreground">
                      Find talent on GigsDo
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <a href="https://gigs.do" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group">
                    Visit GigsDo Website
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

export default GigsDo;