import { useEffect, useRef, useState } from 'react';

interface StatProps {
  value: string;
  label: string;
  subtext: string;
  suffix?: string;
  prefix?: string;
  index: number;
}

function StatCard({ value, label, subtext, suffix = '', prefix = '', index }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const target = parseInt(value.replace(/\D/g, ''));
    const duration = 2500;
    const steps = 80;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div 
      ref={ref} 
      className={`text-center space-y-4 fade-in-section depth-layer-${(index % 3) + 1}`}
    >
      <div className="text-7xl md:text-8xl lg:text-9xl font-black bg-gradient-to-br from-blue-600 via-blue-500 to-black bg-clip-text text-transparent leading-none">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-base md:text-lg font-bold text-muted-foreground uppercase tracking-widest mb-3">
        {label}
      </div>
      <p className="text-sm md:text-base text-muted-foreground/70 max-w-xs mx-auto leading-relaxed px-4">
        {subtext}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 md:py-24 pb-12 md:pb-16 bg-gradient-to-b from-background via-muted/10 to-muted/20 relative overflow-hidden">
      {/* Visual placeholder background with tech network pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-black rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 scale-110">
          <StatCard 
            value="500" 
            label="Hiring Partners" 
            subtext="Top companies trust Shift Group to deliver talent that makes an impact."
            suffix="+" 
            index={0} 
          />
          <StatCard 
            value="3000" 
            label="Careers Launched" 
            subtext="Shift Group candidates successfully transitioned to new professional careers."
            index={1} 
          />
          <StatCard 
            value="60" 
            label="Less Time Spent Sourcing" 
            subtext="Hiring teams spend 60% less time sourcing and screening candidates."
            suffix="%" 
            index={2} 
          />
        </div>
      </div>
    </section>
  );
}
