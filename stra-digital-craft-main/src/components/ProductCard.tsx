import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  name: string;
  tagline: string;
  description: string;
  detailLink: string;
  externalLink: string;
  features: string[];
}

export const ProductCard = ({
  name,
  tagline,
  description,
  detailLink,
  externalLink,
  features,
}: ProductCardProps) => {
  return (
    <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-accent group">
      <div className="mb-4">
        <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-accent transition-colors">
          {name}
        </h3>
        <p className="text-accent font-semibold">{tagline}</p>
      </div>

      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>

      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <span className="text-accent mr-2">•</span>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to={detailLink} className="flex-1">
          <Button variant="default" className="w-full group/btn">
            Learn More
            <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
          </Button>
        </Link>
        <a href={externalLink} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button variant="outline" className="w-full group/btn">
            Visit Site
            <ExternalLink className="ml-2 group-hover/btn:scale-110 transition-transform" size={16} />
          </Button>
        </a>
      </div>
    </Card>
  );
};
