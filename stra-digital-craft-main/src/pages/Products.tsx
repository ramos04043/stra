import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Card } from "@/components/ui/card";

const Products = () => {
  return (
    <>
      <Helmet>
        <title>STRA Technologies Products | AI-Driven Education & No-Code Builder</title>
        <meta 
          name="description" 
          content="Discover STRA's Stratechgy for AI & digital marketing education and Vibebuild, an AI-powered no-code app builder. Practical, accessible tools for learners & founders." 
        />
        <meta name="keywords" content="AI-powered education platform, No-code app development tools, Practical AI learning courses, STRA Technologies, Stratechgy, Vibebuild, GigsDo, AI education, no-code platform" />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="Our Products"
          title="Transforming Education & Development"
          description="Two powerful platforms designed to empower learners and builders with AI-driven tools and practical education."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <ProductCard
                name="Stratechgy"
                tagline="EdTech Platform"
                description="A comprehensive learning platform offering courses in digital marketing, AI, and automation. With a focus on live projects and practical skills, Stratechgy prepares students, freshers, and professionals for real-world success."
                detailLink="/products/stratechgy"
                externalLink="https://www.stratechgy.in"
                features={[
                  "Project-based learning with live cases",
                  "Digital marketing & AI courses",
                  "Designed for students and professionals",
                  "Hands-on automation training",
                  "Real-world skill development",
                ]}
              />

              <ProductCard
                name="Vibebuild"
                tagline="AI No-Code Builder"
                description="An AI-assisted no-code platform that helps founders and teams build applications without writing code. Vibebuild combines artificial intelligence with intuitive visual tools to accelerate app development."
                detailLink="/products/vibebuild"
                externalLink="https://vibebuild.io"
                features={[
                  "AI-powered app generation",
                  "Visual no-code builder",
                  "Perfect for non-technical founders",
                  "Rapid prototyping capabilities",
                  "Full deployment support",
                ]}
              />

              <ProductCard
                name="GigsDo"
                tagline="Smart Freelance Marketplace"
                description="An AI-powered marketplace that connects clients with top freelancers efficiently. GigsDo uses artificial intelligence to streamline the hiring process and ensure perfect project matches."
                detailLink="/products/gigsdo"
                externalLink="https://gigs.do/"
                features={[
                  "AI-powered freelancer matching",
                  "Seamless project posting",
                  "Fast/reliable hiring workflow",
                  "Smart project recommendations",
                  "Efficient talent discovery",
                ]}
              />
            </div>

            <div className="max-w-5xl mx-auto mt-20">
              <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
                Why Choose Our Products?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-2">AI-Powered</h3>
                  <p className="text-sm text-muted-foreground">
                    Both platforms leverage artificial intelligence to enhance learning and building experiences.
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-2">Practical Focus</h3>
                  <p className="text-sm text-muted-foreground">
                    Emphasis on real-world applications, live projects, and tangible outcomes.
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-2">Accessible</h3>
                  <p className="text-sm text-muted-foreground">
                    Designed for beginners and non-technical users without compromising on power.
                  </p>
                </Card>
              </div>

              <div className="bg-secondary/30 rounded-lg p-8 md:p-12 mb-16">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                  Integrated Ecosystem
                </h2>
                <div className="space-y-6 text-muted-foreground">
                  <p className="text-center text-lg">
                    While Stratechgy and Vibebuild serve different purposes, they're part of a 
                    unified ecosystem designed to support your entire journey—from learning to building.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    <div>
                      <h3 className="font-bold text-foreground mb-3">Learn Then Build</h3>
                      <p className="text-sm">
                        Start by mastering digital marketing and AI concepts through Stratechgy's 
                        courses, then apply those skills by building your own products with Vibebuild.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-3">Continuous Growth</h3>
                      <p className="text-sm">
                        Both platforms are constantly evolving with new features, updated content, 
                        and community-driven improvements based on user feedback.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">For Learners</h3>
                  <p className="text-muted-foreground mb-4">
                    If you're looking to gain in-demand skills, advance your career, or pivot into 
                    tech, Stratechgy provides the education you need with real-world projects.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      Career-focused curriculum
                    </li>
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      Live projects and case studies
                    </li>
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      Job-ready skills
                    </li>
                  </ul>
                </Card>

                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">For Builders</h3>
                  <p className="text-muted-foreground mb-4">
                    If you have an idea for an app or product but lack technical skills, Vibebuild 
                    empowers you to build without code using AI assistance.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      No coding required
                    </li>
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      AI-powered development
                    </li>
                    <li className="flex items-center">
                      <span className="text-accent mr-2">✓</span>
                      Rapid deployment
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Products;
