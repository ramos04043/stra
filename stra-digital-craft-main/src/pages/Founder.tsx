import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import founderPhoto from "@/assets/raj.webp";

const Founder = () => {
  return (
    <>
      <Helmet>
        <title>Founder - Raja Thirupathi Selvaraj (Sethira) | STRA Technologies</title>
        <meta 
          name="description" 
          content="Meet Raja Thirupathi Selvaraj (Sethira), founder of STRA Technologies, Stratechgy, and Vibebuild. Digital marketing expert and AI innovation leader." 
        />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="Our Founder"
          title="Raja Thirupathi Selvaraj"
          description="Also known as Sethira, our founder is a digital marketing expert, AI enthusiast, and advocate for building in public."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-center mb-12">
                <div className="w-full max-w-2xl">
                  <img 
                    src={founderPhoto} 
                    alt="Raja Thirupathi Selvaraj (Sethira) - Founder of STRA Technologies"
                    className="w-full h-auto object-contain max-h-[500px] mx-auto"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <Card className="p-6 md:col-span-2">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">About Sethira</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Raja Thirupathi Selvaraj, professionally known as <strong className="text-foreground">Sethira</strong>, 
                      is the visionary founder behind STRA Technologies and its ventures: Stratechgy and Vibebuild.
                    </p>
                    <p>
                      With deep expertise in digital marketing, artificial intelligence, automation, and no-code 
                      development, Sethira has built a reputation for creating practical, outcome-driven solutions 
                      that empower individuals and businesses.
                    </p>
                    <p>
                      His philosophy centers on <strong className="text-foreground">building in public</strong>, 
                      sharing knowledge transparently, and focusing on real-world results rather than theoretical concepts.
                    </p>
                    <p>
                      Through STRA Technologies, Sethira is democratizing access to technology education and 
                      app development tools, making them accessible to students, professionals, and non-technical founders alike.
                    </p>
                  </div>
                </Card>

                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4">Areas of Expertise</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <span className="text-accent mr-2">✓</span>
                        Digital Marketing
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">✓</span>
                        Artificial Intelligence
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">✓</span>
                        Marketing Automation
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">✓</span>
                        No-Code Development
                      </li>
                      <li className="flex items-center">
                        <span className="text-accent mr-2">✓</span>
                        EdTech Innovation
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-6 bg-accent/5 border-accent">
                    <h3 className="font-bold text-lg mb-3">Visit Sethira's Website</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Learn more about Sethira's work, insights, and philosophy.
                    </p>
                    <a href="https://sethira.com" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full group">
                        Visit sethira.com
                        <ExternalLink className="ml-2 group-hover:scale-110 transition-transform" size={16} />
                      </Button>
                    </a>
                  </Card>
                </div>
              </div>

              <Card className="p-8 md:p-12 bg-primary text-primary-foreground mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Leadership Philosophy</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Build in Public</h3>
                    <p className="text-sm opacity-90">
                      Transparency and community sharing drive innovation and create genuine connections 
                      with learners and users.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Practical Outcomes</h3>
                    <p className="text-sm opacity-90">
                      Focus on real-world results and hands-on experience rather than just theoretical knowledge.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">AI-First Mindset</h3>
                    <p className="text-sm opacity-90">
                      Leverage artificial intelligence to create smarter, more efficient solutions across 
                      education and product development.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Democratize Technology</h3>
                    <p className="text-sm opacity-90">
                      Make advanced technology accessible to everyone, regardless of their technical background 
                      or resources.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Entrepreneurial Journey</h2>
                <Card className="p-8">
                  <div className="space-y-6 text-muted-foreground">
                    <p>
                      Sethira's journey into technology and education began with a simple observation: 
                      the gap between what's taught in traditional education and what's needed in the 
                      real world is growing wider every day.
                    </p>
                    <p>
                      With a background in digital marketing and a passion for emerging technologies, 
                      he founded STRA Technologies to bridge this gap. The vision was clear—create 
                      platforms that combine practical education with innovative tools.
                    </p>
                    <p>
                      Today, through Stratechgy and Vibebuild, thousands of students, professionals, 
                      and founders are learning new skills and building their dreams. Sethira continues 
                      to guide the company with a hands-on approach, staying connected to users and 
                      constantly iterating based on feedback.
                    </p>
                  </div>
                </Card>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Vision for the Future</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3">Education Revolution</h3>
                    <p className="text-sm text-muted-foreground">
                      Transform how people learn technology by making education more practical, 
                      accessible, and outcome-focused.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3">AI Accessibility</h3>
                    <p className="text-sm text-muted-foreground">
                      Make artificial intelligence tools and knowledge available to everyone, 
                      not just technical experts.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-3">No-Code Future</h3>
                    <p className="text-sm text-muted-foreground">
                      Empower non-technical founders to bring their ideas to life through 
                      intuitive, AI-powered development tools.
                    </p>
                  </Card>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Key Achievements & Focus Areas
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Digital Marketing Mastery</h3>
                    <p className="text-muted-foreground">
                      Deep expertise in SEO, content marketing, social media strategy, and paid advertising. 
                      Teaches practical frameworks that deliver measurable results.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">AI Integration Expert</h3>
                    <p className="text-muted-foreground">
                      Specializes in making AI accessible and practical for business applications, 
                      from automation to intelligent app development.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Educator & Mentor</h3>
                    <p className="text-muted-foreground">
                      Passionate about teaching and mentoring the next generation of digital marketers, 
                      developers, and entrepreneurs.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-accent">Product Innovation</h3>
                    <p className="text-muted-foreground">
                      Continuously developing new tools and platforms that solve real problems for 
                      learners and builders.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Founder;
