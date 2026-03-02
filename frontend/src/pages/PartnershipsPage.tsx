import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Target, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function PartnershipsPage() {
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
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/partnership-handshake.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/95" />
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">
                Partnership Programs
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Help Your{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Alumni Succeed
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Partner with Shift Group to provide your alumni network with career transition support and access to top-tier opportunities.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 animate-fade-in-delay-2">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Become a Partner
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 fade-in-section">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Partnership{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Benefits
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Join leading organizations that trust Shift Group to support their alumni networks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="fade-in-section p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black mb-4">Alumni Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Provide your alumni with comprehensive career transition support, including resume building, interview preparation, and job placement assistance.
                </p>
              </div>

              <div className="fade-in-section p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black mb-4">Targeted Opportunities</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Connect your alumni with companies actively seeking candidates with their unique skill sets and backgrounds.
                </p>
              </div>

              <div className="fade-in-section p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black mb-4">Success Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Access detailed analytics and reporting on alumni placement rates, career progression, and program effectiveness.
                </p>
              </div>

              <div className="fade-in-section p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black mb-4">Brand Enhancement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Strengthen your organization's reputation by demonstrating commitment to alumni success and career development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 fade-in-section">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                How{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  It Works
                </span>
              </h2>
              <p className="text-xl text-muted-foreground">
                A simple, effective process to support your alumni network.
              </p>
            </div>

            <div className="space-y-8">
              <div className="fade-in-section flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center text-white font-black text-xl">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-2">Partnership Agreement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We work with you to establish a customized partnership program that meets your organization's specific needs and goals.
                  </p>
                </div>
              </div>

              <div className="fade-in-section flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center text-white font-black text-xl">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-2">Alumni Onboarding</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your alumni gain access to our platform, resources, and dedicated support team to begin their career transition journey.
                  </p>
                </div>
              </div>

              <div className="fade-in-section flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center text-white font-black text-xl">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-2">Career Placement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We match alumni with opportunities, provide interview preparation, and support them through the entire hiring process.
                  </p>
                </div>
              </div>

              <div className="fade-in-section flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center text-white font-black text-xl">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-2">Ongoing Support</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We provide continuous support and reporting to ensure long-term success for your alumni and partnership program.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Partner With Us?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join the organizations that are making a difference in their alumni's lives. Let's discuss how we can support your network.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
                onClick={() => navigate({ to: '/about-us' })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
