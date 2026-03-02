import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animations
    setIsLoaded(true);

    const handleScroll = () => {
      const scrolled = window.scrollY;
      
      // Multi-layer parallax effect with varying speeds
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px) scale(${1 + scrolled * 0.0002})`;
      }
      
      if (overlayRef.current) {
        overlayRef.current.style.opacity = `${Math.min(1, 0.6 + scrolled * 0.001)}`;
      }

      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${scrolled * 0.2}px)`;
        contentRef.current.style.opacity = `${Math.max(0, 1 - scrolled * 0.002)}`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Enhanced Parallax Background with full-width visual placeholder */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          backgroundImage: 'url(/assets/generated/hero-background-blue.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'translateZ(0)',
        }}
      >
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background transition-opacity duration-300"
        />
      </div>

      {/* Content with fluid reveal animations */}
      <div 
        ref={contentRef}
        className="container mx-auto px-4 relative z-10 pt-20 pb-8 will-change-transform will-change-opacity"
      >
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className={`space-y-4 ${isLoaded ? 'animate-hero-fade-in' : 'opacity-0'}`}>
            <h1 className="hero-headline font-black leading-[1.15] tracking-tight">
              <span className="block hero-headline-black">The Premier Platform for Building</span>
              <span className="block gradient-text-blue-dark">Careers &amp; High-Performing Teams</span>
            </h1>
          </div>

          <p className={`text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed ${isLoaded ? 'animate-hero-slide-up animate-delay-400' : 'opacity-0'}`}>
            Empowering Athletes & Veterans to build impactful careers and connecting companies with a pipeline of exceptional talent
          </p>

          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 ${isLoaded ? 'animate-hero-slide-up animate-delay-600' : 'opacity-0'}`}>
            <Button 
              size="lg" 
              className="text-lg px-12 py-8 font-bold group button-magnetic button-glow-pulse shadow-2xl h-auto relative overflow-hidden w-full sm:w-auto sm:min-w-[320px]"
              onClick={() => navigate({ to: '/candidates' })}
            >
              <span className="relative z-10">
                I'm Looking for a New Career
                <ArrowRight className="ml-2 h-5 w-5 inline-block group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-12 py-8 font-bold button-magnetic button-glow-pulse shadow-xl h-auto border-2 hover:border-primary w-full sm:w-auto sm:min-w-[320px]"
              onClick={() => navigate({ to: '/companies' })}
            >
              I'm Looking To Hire Talent
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
