import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Briefcase, ExternalLink } from "lucide-react";

const Stratechgy = () => {
  return (
    <>
      <Helmet>
        <title>Stratechgy | AI-Powered Digital Marketing & Automation Courses</title>
        <meta 
          name="description" 
          content="Master digital marketing, AI, and automation with Stratechgy's hands-on courses. Live projects and expert mentorship prepare you for real-world success." 
        />
        <meta name="keywords" content="Digital marketing and AI training, Practical AI learning, Marketing automation training, Project-based digital marketing course, Stratechgy, AI-powered education, hands-on marketing courses, live projects, expert mentorship" />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="EdTech Platform"
          title="Stratechgy"
          description="Master digital marketing, AI, and automation through practical, project-based learning designed for real-world success."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About Stratechgy</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Stratechgy is a comprehensive EdTech platform that bridges the gap between theoretical 
                  knowledge and practical skills. We offer courses in digital marketing, artificial intelligence, 
                  and automation, all centered around live projects and real-world applications.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're a student looking to enter the job market, a fresher seeking to upskill, 
                  or a working professional aiming to stay ahead, Stratechgy provides the tools and training 
                  you need to succeed in the digital age.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <BookOpen className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">Live Projects</h3>
                  <p className="text-sm text-muted-foreground">
                    Learn by doing with real-world projects and case studies
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Users className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">For Everyone</h3>
                  <p className="text-sm text-muted-foreground">
                    Students, freshers, and professionals welcome
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                    <Briefcase className="text-accent" size={24} />
                  </div>
                  <h3 className="font-bold mb-2">Career Ready</h3>
                  <p className="text-sm text-muted-foreground">
                    Skills that employers actually look for
                  </p>
                </Card>
              </div>

              <Card className="p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Course Offerings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Digital Marketing</h3>
                    <p className="text-muted-foreground">
                      Comprehensive training in SEO, social media marketing, content strategy, PPC advertising, 
                      and analytics. Learn to create and execute effective marketing campaigns.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Artificial Intelligence</h3>
                    <p className="text-muted-foreground">
                      Understand AI fundamentals, machine learning concepts, and practical AI applications 
                      in marketing and business contexts. No advanced math required.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-accent">Marketing Automation</h3>
                    <p className="text-muted-foreground">
                      Master automation tools and workflows to streamline marketing processes, improve 
                      efficiency, and scale your campaigns effectively.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 md:p-12 bg-secondary/30">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Stratechgy?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">✓</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Practical Learning:</strong> Every course includes 
                      live projects that you can add to your portfolio.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">✓</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Industry-Relevant:</strong> Curriculum designed 
                      based on current market demands and trends.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">✓</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">AI Integration:</strong> Learn how to leverage 
                      AI tools to enhance your marketing and productivity.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent font-bold mr-3">✓</span>
                    <span className="text-muted-foreground">
                      <strong className="text-foreground">Expert Instruction:</strong> Taught by professionals 
                      with real-world experience in digital marketing and AI.
                    </span>
                  </li>
                </ul>
              </Card>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Learning Methodology</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Project-Based Learning</h3>
                    <p className="text-muted-foreground mb-4">
                      Every course includes multiple real-world projects that simulate actual 
                      business scenarios. You'll work on campaigns, strategies, and implementations 
                      that mirror professional work.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      By the end of each course, you'll have portfolio pieces to show potential employers.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Interactive Sessions</h3>
                    <p className="text-muted-foreground mb-4">
                      Live classes with expert instructors provide opportunities for questions, 
                      discussions, and personalized feedback on your work.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Recorded sessions are available for review, ensuring you never miss important content.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Industry Tools & Platforms</h3>
                    <p className="text-muted-foreground mb-4">
                      Get hands-on experience with the same tools professionals use daily, including 
                      analytics platforms, automation software, and AI technologies.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Learn not just theory, but practical implementation across multiple tools.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3 text-accent">Community Support</h3>
                    <p className="text-muted-foreground mb-4">
                      Join a vibrant community of learners and professionals who share insights, 
                      collaborate on projects, and support each other's growth.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Network with peers and build connections that last beyond the course.
                    </p>
                  </Card>
                </div>
              </div>

              <Card className="p-8 md:p-12 bg-accent/5 border-accent mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Who Should Enroll?</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2">Students & Fresh Graduates</h3>
                    <p className="text-muted-foreground">
                      Bridge the gap between academic learning and industry requirements. Gain 
                      practical skills that make you job-ready and competitive in the market.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Working Professionals</h3>
                    <p className="text-muted-foreground">
                      Upskill to stay relevant in your field or pivot to a new career in digital 
                      marketing, AI, or automation. Flexible learning fits your schedule.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Entrepreneurs & Business Owners</h3>
                    <p className="text-muted-foreground">
                      Learn to market your business effectively, leverage AI for growth, and 
                      automate processes to save time and resources.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Career Switchers</h3>
                    <p className="text-muted-foreground">
                      Make a confident transition into tech and digital fields with comprehensive 
                      training that covers fundamentals through advanced concepts.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Success Stories & Outcomes
                </h2>
                <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our students have gone on to land jobs at leading companies, launch successful 
                  freelance careers, and grow their own businesses using skills learned at Stratechgy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">Career Growth</div>
                    <p className="text-sm text-muted-foreground">
                      Students advance to better positions
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">Practical Skills</div>
                    <p className="text-sm text-muted-foreground">
                      Real-world ready from day one
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">Industry Tools</div>
                    <p className="text-sm text-muted-foreground">
                      Experience with professional platforms
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <a href="https://www.stratechgy.in" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group">
                    Visit Stratechgy Website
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

export default Stratechgy;
