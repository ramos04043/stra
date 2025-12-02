import { Helmet } from "react-helmet";
import { Hero } from "@/components/Hero";
import { BlogCard } from "@/components/BlogCard";

const blogPosts = [
  {
    slug: "future-of-ai-education",
    title: "The Future of AI in Education: Transforming Learning Experiences",
    excerpt: "Explore how artificial intelligence is revolutionizing education, from personalized learning paths to intelligent tutoring systems that adapt to individual student needs.",
    category: "AI & Education",
    date: "Nov 28, 2025",
    author: "Sethira",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
  },
  {
    slug: "digital-marketing-trends-2025",
    title: "Digital Marketing Trends to Watch in 2025",
    excerpt: "Discover the latest digital marketing strategies that are reshaping the industry, from AI-powered personalization to voice search optimization and beyond.",
    category: "Digital Marketing",
    date: "Nov 25, 2025",
    author: "Sethira",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  },
  {
    slug: "no-code-revolution",
    title: "The No-Code Revolution: Building Without Boundaries",
    excerpt: "Learn how no-code platforms are democratizing app development, enabling non-technical founders to bring their ideas to life faster than ever before.",
    category: "No-Code",
    date: "Nov 22, 2025",
    author: "Sethira",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
  },
  {
    slug: "marketing-automation-guide",
    title: "Complete Guide to Marketing Automation in 2025",
    excerpt: "Master marketing automation with practical strategies, tools, and workflows that drive results. Learn how to automate your campaigns while maintaining authenticity.",
    category: "Marketing Automation",
    date: "Nov 20, 2025",
    author: "Sethira",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80"
  },
  {
    slug: "ai-powered-content-creation",
    title: "AI-Powered Content Creation: Tools and Best Practices",
    excerpt: "Discover how to leverage AI tools for content creation while maintaining quality and authenticity. A practical guide for marketers and creators.",
    category: "AI & Content",
    date: "Nov 18, 2025",
    author: "Sethira",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
  },
  {
    slug: "building-in-public",
    title: "Building in Public: Lessons from the Trenches",
    excerpt: "Sharing our journey of building STRA Technologies openly. Learn the benefits, challenges, and strategies for transparent product development.",
    category: "Entrepreneurship",
    date: "Nov 15, 2025",
    author: "Sethira",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
  }
];

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Blog - AI, Marketing & No-Code Insights | STRA Technologies</title>
        <meta 
          name="description" 
          content="Read expert insights on AI, digital marketing trends, no-code development, and educational technology from STRA Technologies and founder Sethira." 
        />
      </Helmet>

      <main>
        <Hero
          variant="compact"
          subtitle="Insights & Resources"
          title="STRA Technologies Blog"
          description="Expert insights on AI, digital marketing, no-code development, and the future of education."
        />

        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                  <BlogCard key={post.slug} {...post} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Blog;
