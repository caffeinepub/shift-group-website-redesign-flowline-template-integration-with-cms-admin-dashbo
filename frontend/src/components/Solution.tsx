import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

export default function Solution() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden">
      {/* Background visual placeholder */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 fade-in-section">
          <p className="text-sm font-bold text-primary uppercase tracking-wider mb-4">
            The Solution
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            ELITE PERFORMERS MAKE{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ELITE BUSINESS PEOPLE
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            They're already driven to achieve excellence. Shift Connect preps them for business and puts top candidates at your fingertips.
          </p>
        </div>

        {/* Main visual placeholder with video preview */}
        <div className="max-w-5xl mx-auto fade-in-section">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer border-2 border-border hover:border-blue-600 transition-all duration-500">
            <img
              src="/assets/generated/office-workspace-blue.png"
              alt="Shift Connect Platform"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <Button size="lg" className="rounded-full w-20 h-20 p-0 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Play className="h-8 w-8 ml-1" fill="currentColor" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
