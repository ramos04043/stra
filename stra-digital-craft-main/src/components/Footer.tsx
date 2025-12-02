import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">STRA Technologies</h3>
            <p className="text-sm opacity-90">
              Building the future with AI, education, and no-code innovation.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              <a href="#" aria-label="LinkedIn" className="opacity-90 hover:opacity-100 transition-opacity">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="opacity-90 hover:opacity-100 transition-opacity">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" aria-label="GitHub" className="opacity-90 hover:opacity-100 transition-opacity">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/founder" className="opacity-90 hover:opacity-100 transition-opacity">
                  Our Founder
                </Link>
              </li>
              <li>
                <Link to="/contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products/stratechgy" className="opacity-90 hover:opacity-100 transition-opacity">
                  Stratechgy
                </Link>
              </li>
              <li>
                <Link to="/products/vibebuild" className="opacity-90 hover:opacity-100 transition-opacity">
                  Vibebuild
                </Link>
              </li>
              <li>
                <Link to="/products/gigsdo" className="opacity-90 hover:opacity-100 transition-opacity">
                  GigsDo
                </Link>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold mb-4">Location</h4>
            <p className="text-sm opacity-90">
              Chennai, India
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2 opacity-90">
                <Mail className="h-4 w-4" />
                <a href="mailto:hello@stratechgy.com" className="hover:opacity-100 transition-opacity">hello@stratechgy.com</a>
              </li>
              <li className="flex items-center gap-2 opacity-90">
                <Phone className="h-4 w-4" />
                <a href="tel:+919000000000" className="hover:opacity-100 transition-opacity">+91 90000 00000</a>
              </li>
              <li className="flex items-center gap-2 opacity-90">
                <MapPin className="h-4 w-4" />
                <span>Available worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-75">
          <p>&copy; {currentYear} STRA Technologies. All rights reserved.</p>
          <p className="mt-2">Made with passion in Chennai, India.</p>
        </div>
      </div>
    </footer>
  );
};
