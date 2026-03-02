import { SiX, SiLinkedin, SiInstagram, SiTiktok } from 'react-icons/si';
import { Heart } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SHIFT GROUP
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Shift Group's platform transforms the skills of athletes and veterans into business-ready talent for companies seeking high-performing teams.
            </p>
            <div className="flex space-x-4">
              <a href="https://x.com/shiftgroup_hq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiX className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@shiftgroup_hq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiTiktok className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/shift-groupllc/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/shiftgroup_hq/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-black text-sm uppercase tracking-wider">Contact</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><a href="tel:6176934665" className="hover:text-primary transition-colors">(617) 693-4665</a></p>
              <p><a href="mailto:sales@shiftgroup.io" className="hover:text-primary transition-colors">sales@shiftgroup.io</a></p>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-4">
            <h3 className="font-black text-sm uppercase tracking-wider">Address</h3>
            <div className="text-sm text-muted-foreground">
              <p>376 Boylston Street</p>
              <p>Suite 203</p>
              <p>Boston, MA 02116</p>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h3 className="font-black text-sm uppercase tracking-wider">Explore</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link to="/candidates" className="text-muted-foreground hover:text-primary transition-colors">
                Grow Your Career
              </Link>
              <Link to="/companies" className="text-muted-foreground hover:text-primary transition-colors">
                Build Your Team
              </Link>
              <Link to="/about-us" className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link to="/book-demo" className="text-muted-foreground hover:text-primary transition-colors">
                Book a Demo
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © 2025 Shift Group. Built with <Heart className="inline h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
              caffeine.ai
            </a>
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms & Services
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
