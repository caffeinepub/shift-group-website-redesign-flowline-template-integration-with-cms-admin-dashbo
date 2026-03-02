import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, TrendingDown } from 'lucide-react';

export default function Challenges() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-section">
          <p className="text-sm font-bold text-primary uppercase tracking-wider mb-4">
            Challenges
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
            We Solve Real{' '}
            <span className="bg-gradient-to-r from-destructive to-primary bg-clip-text text-transparent">
              Problems
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="fade-in-section border-2 hover:border-destructive/50 transition-all duration-300">
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-black">The Life Transition</h3>
              <p className="text-muted-foreground leading-relaxed">
                You've dedicated your life to sport or service. And once the uniform's come off, finding a new purpose is daunting.
              </p>
            </CardContent>
          </Card>

          <Card className="fade-in-section border-2 hover:border-destructive/50 transition-all duration-300" style={{ animationDelay: '150ms' }}>
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
                <TrendingDown className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-black">The Hiring Gamble</h3>
              <p className="text-muted-foreground leading-relaxed">
                Attrition at companies is higher than ever, making hiring feel like a gamble. You never truly know what level of talent or tenacity you're getting.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
