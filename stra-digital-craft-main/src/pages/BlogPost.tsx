import { Helmet } from "react-helmet";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { blogPostsData } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPostsData[slug as keyof typeof blogPostsData];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link to="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | STRA Technologies Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <main className="py-12">
        <article className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <Link to="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft size={16} className="mr-2" />
              Back to Blog
            </Button>
          </Link>

          <div className="mb-8">
            <span className="text-accent font-semibold">{post.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">{post.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {post.image && (
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-96 object-cover rounded-lg mb-12"
            />
          )}

          <div className="prose prose-lg max-w-none">
            {post.content.map((section, index) => (
              <div key={index} className="mb-8">
                {section.heading && (
                  <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
                )}
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-muted-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <Card className="mt-12 p-8 bg-secondary/30">
            <h3 className="text-2xl font-bold mb-4">About the Author</h3>
            <p className="text-muted-foreground">
              <strong>Sethira (Raja Thirupathi Selvaraj)</strong> is the founder of STRA Technologies, 
              Stratechgy, and Vibebuild. With expertise in digital marketing, AI, and no-code development, 
              he's passionate about democratizing technology education and empowering builders worldwide.
            </p>
          </Card>
        </article>
      </main>
    </>
  );
};

export default BlogPost;
