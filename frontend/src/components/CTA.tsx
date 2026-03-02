import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-black opacity-95" />
      <div className="absolute inset-0 bg-[url('/assets/generated/tech-network-blue.png')] bg-cover bg-center opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4 fade-in-section">
            <p className="text-sm font-bold text-blue-200 uppercase tracking-wider">
              Let's Get Started
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
              GET YOURSELF OR YOUR TEAM DIALED IN WITH SHIFT GROUP
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 fade-in-section">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 font-bold group"
              onClick={() => navigate({ to: '/candidates' })}
            >
              Find A Career
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 font-bold bg-transparent text-white border-white hover:bg-white hover:text-black"
              onClick={() => navigate({ to: '/companies' })}
            >
              Find Your Next Hire
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
