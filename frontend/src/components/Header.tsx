import { useState, useEffect } from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();

  const isAuthenticated = !!identity;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    navigate({ to: path });
  };

  const handleExternalLogin = () => {
    window.location.href = 'https://connect.shiftgroup.io/auth/signin';
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img 
              src="https://i.imgur.com/efqQjXt.png" 
              alt="Shift Group Logo" 
              className="h-10 w-auto md:h-12 transition-all duration-200 hover:opacity-90"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link
              to="/candidates"
              className="text-sm font-semibold text-foreground/80 hover:text-blue-600 transition-colors duration-200"
            >
              Grow Your Career
            </Link>
            <Link
              to="/companies"
              className="text-sm font-semibold text-foreground/80 hover:text-blue-600 transition-colors duration-200"
            >
              Companies
            </Link>
            <Link
              to="/partnerships"
              className="text-sm font-semibold text-foreground/80 hover:text-blue-600 transition-colors duration-200"
            >
              Partnerships
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm font-semibold text-foreground/80 hover:text-blue-600 transition-colors duration-200 flex items-center gap-1">
                About <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
                <DropdownMenuItem onClick={() => navigate({ to: '/about-us' })}>
                  About Shift Group
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: '/hall-of-fame' })}>
                  Hall of Fame
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm font-semibold text-foreground/80 hover:text-blue-600 transition-colors duration-200 flex items-center gap-1">
                Resources <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
                <DropdownMenuItem onClick={() => navigate({ to: '/case-studies' })}>
                  Case Studies
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: '/blog' })}>
                  Blog
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: '/press-releases' })}>
                  Press Releases
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: '/announcements' })}>
                  Announcements
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: '/roi-calculator' })}>
                  ROI Calculator
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            {isAuthenticated && isAdmin && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate({ to: '/admin/dashboard' })}
                className="font-semibold border-blue-600/30 text-blue-600 hover:bg-blue-600/10 hover:border-blue-600/50 transition-all duration-200"
              >
                Admin
              </Button>
            )}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleExternalLogin}
              className="font-semibold border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-200"
            >
              Login
            </Button>
            <Button 
              size="sm" 
              className="font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/20 transition-all duration-200" 
              onClick={() => navigate({ to: '/book-demo' })}
            >
              Book a Demo
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col space-y-4 mt-8">
                <button
                  onClick={() => handleNavClick('/candidates')}
                  className="text-lg font-semibold text-foreground hover:text-blue-600 transition-colors text-left"
                >
                  Grow Your Career
                </button>
                <button
                  onClick={() => handleNavClick('/companies')}
                  className="text-lg font-semibold text-foreground hover:text-blue-600 transition-colors text-left"
                >
                  Companies
                </button>
                <button
                  onClick={() => handleNavClick('/partnerships')}
                  className="text-lg font-semibold text-foreground hover:text-blue-600 transition-colors text-left"
                >
                  Partnerships
                </button>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="about" className="border-none">
                    <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-blue-600 py-0 hover:no-underline">
                      About
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col space-y-2 pt-2 pl-4">
                      <button
                        onClick={() => handleNavClick('/about-us')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        About Shift Group
                      </button>
                      <button
                        onClick={() => handleNavClick('/hall-of-fame')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        Hall of Fame
                      </button>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="resources" className="border-none">
                    <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-blue-600 py-0 hover:no-underline">
                      Resources
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col space-y-2 pt-2 pl-4">
                      <button
                        onClick={() => handleNavClick('/case-studies')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        Case Studies
                      </button>
                      <button
                        onClick={() => handleNavClick('/blog')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        Blog
                      </button>
                      <button
                        onClick={() => handleNavClick('/press-releases')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        Press Releases
                      </button>
                      <button
                        onClick={() => handleNavClick('/announcements')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        Announcements
                      </button>
                      <button
                        onClick={() => handleNavClick('/roi-calculator')}
                        className="text-base font-medium text-foreground/80 hover:text-blue-600 transition-colors text-left py-2"
                      >
                        ROI Calculator
                      </button>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                
                <div className="flex flex-col space-y-3 pt-6 border-t">
                  {isAuthenticated && isAdmin && (
                    <Button 
                      variant="outline" 
                      className="w-full border-blue-600/30 text-blue-600 hover:bg-blue-600/10 hover:border-blue-600/50" 
                      onClick={() => handleNavClick('/admin/dashboard')}
                    >
                      Admin Dashboard
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={handleExternalLogin}
                  >
                    Login
                  </Button>
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" 
                    onClick={() => handleNavClick('/book-demo')}
                  >
                    Book a Demo
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
