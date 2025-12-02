import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroProps {
  title: string;
  subtitle?: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: "default" | "compact";
}

export const Hero = ({ 
  title, 
  subtitle, 
  description, 
  ctaText, 
  ctaLink,
  variant = "default" 
}: HeroProps) => {
  const isCompact = variant === "compact";

  return (
    <section className={`relative ${isCompact ? 'pt-32 pb-16' : 'pt-40 pb-24'} hero-gradient overflow-hidden`}>
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          {subtitle && (
            <p className="text-accent font-semibold mb-4 text-sm md:text-base tracking-wide uppercase slide-up">
              {subtitle}
            </p>
          )}
          
          <h1 className={`${isCompact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-7xl'} font-bold mb-6 slide-up`}>
            {title}
          </h1>
          
          <p className={`${isCompact ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'} opacity-90 mb-8 slide-up leading-relaxed`}>
            {description}
          </p>
          
          {ctaText && ctaLink && (
            <div className="slide-up">
              <Link to={ctaLink}>
                <Button size="lg" variant="secondary" className="group">
                  {ctaText}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
