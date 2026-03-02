import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Users, TrendingUp, Clock, Target } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import Clients from '../components/Clients';
import Testimonials from '../components/Testimonials';

export default function CompaniesPage() {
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
            backgroundImage: 'url(/assets/generated/office-workspace-blue.png)',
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
                For Companies
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  YOUR TEAMMATE FOR TOP TALENT
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Access a pipeline of exceptional candidates from athletic and military backgrounds who bring discipline, leadership, and results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in-delay-2">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Start Hiring
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold"
              >
                View Success Stories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section with supporting visuals */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
        {/* Background visual placeholder */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              Why Partner With Us
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              The Shift Group{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Advantage
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <Card className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl text-center group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-3xl font-black text-blue-600">&lt;3%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">Candidate Attrition</p>
              </CardContent>
            </Card>

            <Card className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl text-center group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-3xl font-black text-blue-600">3X</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">Faster Ramp Time</p>
              </CardContent>
            </Card>

            <Card className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl text-center group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-3xl font-black text-blue-600">60%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">Less Time Sourcing</p>
              </CardContent>
            </Card>

            <Card className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl text-center group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Target className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-3xl font-black text-blue-600">0</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">Resume Overload</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <Clients />

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section with background visual */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/assets/generated/hero-background-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-black/20 to-blue-600/20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Transform Your Hiring?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join 500+ companies who trust Shift Group to deliver exceptional talent that performs from day one.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Partner With Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
              >
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
