import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image?: string;
}

export const BlogCard = ({ 
  slug, 
  title, 
  excerpt, 
  category, 
  date, 
  author, 
  readTime,
  image 
}: BlogCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      {image && (
        <div className="overflow-hidden h-48">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="text-accent font-semibold">{category}</span>
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {date}
          </span>
          <span>{readTime}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <User size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">{author}</span>
          </div>
          
          <Link to={`/blog/${slug}`}>
            <Button variant="ghost" size="sm" className="group/btn">
              Read More
              <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};
