import { useEffect, useRef, useState } from 'react';

export default function PlatformShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '50px 0px -50px 0px',
      }
    );

    if (showcaseRef.current) {
      observer.observe(showcaseRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current || !showcaseRef.current) return;

      const rect = showcaseRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));

      // Parallax effect for the image
      imageRef.current.style.transform = `translateY(${scrollProgress * -40}px) scale(${1 + scrollProgress * 0.05})`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={showcaseRef}
      className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-background via-background/95 to-background"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Platform mockup frame */}
        <div
          className={`max-w-6xl mx-auto transition-all duration-1200 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-20'
          }`}
          style={{
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Outer frame with gradient border */}
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-blue-600/20 via-blue-500/10 to-transparent shadow-2xl">
            {/* Inner frame */}
            <div className="relative rounded-xl bg-gradient-to-br from-background via-background/98 to-background/95 p-3 md:p-4 shadow-inner">
              {/* Browser chrome mockup */}
              <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-muted/50 rounded-t-lg border-b border-border/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 mx-4 h-6 bg-background/80 rounded border border-border/50 flex items-center px-3">
                  <div className="w-3 h-3 text-muted-foreground/50">🔒</div>
                  <span className="ml-2 text-xs text-muted-foreground/70 font-mono">
                    shiftgroup.io/platform
                  </span>
                </div>
              </div>

              {/* Platform screenshot placeholder */}
              <div
                ref={imageRef}
                className="relative aspect-[3/2] rounded-lg overflow-hidden bg-gradient-to-br from-blue-950/20 via-blue-900/10 to-background shadow-2xl will-change-transform"
              >
                <img
                  src="/assets/generated/platform-showcase-mockup.png"
                  alt="Shift Group Platform Interface"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />

                {/* Subtle glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-blue-600/5 pointer-events-none" />
              </div>

              {/* Bottom accent line */}
              <div className="mt-3 h-1 bg-gradient-to-r from-transparent via-blue-600/30 to-transparent rounded-full" />
            </div>

            {/* Outer glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-blue-600/10 via-blue-500/5 to-transparent rounded-2xl blur-xl -z-10 opacity-50" />
          </div>

          {/* Optional caption text */}
          <div
            className={`text-center mt-8 transition-all duration-1000 delay-300 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <p className="text-sm md:text-base text-muted-foreground font-medium">
              Seamless platform experience designed for elite talent and high-performing teams
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
