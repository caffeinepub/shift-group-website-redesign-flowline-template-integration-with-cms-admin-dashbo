import { useEffect, useRef } from 'react';

const clients = [
  'Redwood', 'Snap Raise', 'MLSPA', 'BlackKite', 'Virginia Cavaliers',
  'Boston College', 'Oregon State', 'Seal Future Foundation'
];

export default function Clients() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const scroll = () => {
      scrollPosition += 0.5;
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
    };

    const interval = setInterval(scroll, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 md:py-16 bg-muted/20 relative overflow-hidden transition-all duration-700 ease-fluid">
      {/* Subtle gradient overlay for smooth transition from stats */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-muted/30 to-muted/20 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="overflow-hidden fade-in-section">
          <div
            ref={scrollRef}
            className="flex space-x-12 overflow-x-hidden"
            style={{ scrollBehavior: 'auto' }}
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-48 h-24 bg-background rounded-xl border-2 flex items-center justify-center font-bold text-lg text-muted-foreground hover:text-foreground hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
