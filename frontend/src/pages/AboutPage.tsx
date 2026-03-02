import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import HowItWorks from '../components/HowItWorks';

export default function AboutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = 'smooth';

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with visual placeholder */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Hero background visual */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/hero-background-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/90" />
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">
                About Shift Group
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Connecting Talent with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Opportunity
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              We believe that athletes and veterans possess unique skills that translate directly into corporate success. Our mission is to bridge that gap.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section with supporting visuals */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
        {/* Background visual placeholder */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/assets/generated/office-workspace-blue.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="fade-in-section text-center">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Mission
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Shift Group was founded on the belief that the skills developed through athletics and military service—discipline, teamwork, resilience, and leadership—are exactly what companies need to build high-performing teams. We exist to help talented individuals transition into meaningful careers while providing companies with access to exceptional talent.
              </p>
            </div>

            <div className="fade-in-section text-center">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Values
                </span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="space-y-4 p-6 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                  {/* Visual placeholder for value icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-8 h-8 rounded-full bg-blue-600" />
                  </div>
                  <h3 className="text-2xl font-black">Excellence</h3>
                  <p className="text-muted-foreground">
                    We hold ourselves to the highest standards in everything we do, from candidate preparation to company partnerships.
                  </p>
                </div>
                <div className="space-y-4 p-6 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                  {/* Visual placeholder for value icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-8 h-8 rounded-full bg-blue-600" />
                  </div>
                  <h3 className="text-2xl font-black">Integrity</h3>
                  <p className="text-muted-foreground">
                    We build trust through transparency, honesty, and doing what's right for our candidates and partners.
                  </p>
                </div>
                <div className="space-y-4 p-6 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                  {/* Visual placeholder for value icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-8 h-8 rounded-full bg-blue-600" />
                  </div>
                  <h3 className="text-2xl font-black">Impact</h3>
                  <p className="text-muted-foreground">
                    We measure our success by the lives we change and the careers we help build.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* CTA Section with background visual */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-black/20 to-blue-600/20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Join the{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Shift Group Community
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you're looking to start a new career or build your team, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/candidates' })}
              >
                For Candidates
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
                onClick={() => navigate({ to: '/companies' })}
              >
                For Companies
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
