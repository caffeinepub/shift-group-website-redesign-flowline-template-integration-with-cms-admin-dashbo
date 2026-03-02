import { useEffect } from 'react';
import { Calendar, ExternalLink } from 'lucide-react';

export default function PressReleasesPage() {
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

  const pressReleases = [
    {
      title: "Shift Group Announces $10M Series A Funding",
      date: "January 3, 2026",
      excerpt: "Leading venture capital firms invest in Shift Group's mission to connect elite talent with top companies.",
      category: "Funding"
    },
    {
      title: "Partnership with Major University Athletic Programs",
      date: "December 18, 2025",
      excerpt: "Shift Group expands partnerships to support student-athletes in career transition planning.",
      category: "Partnerships"
    },
    {
      title: "Shift Group Reaches 5,000 Successful Placements",
      date: "November 30, 2025",
      excerpt: "Company milestone demonstrates growing demand for athlete and veteran talent in corporate America.",
      category: "Milestones"
    },
    {
      title: "New Platform Features Enhance Candidate Experience",
      date: "November 15, 2025",
      excerpt: "Latest technology updates streamline the career transition process for candidates and companies.",
      category: "Product"
    },
    {
      title: "Shift Group Named Top Recruiting Platform",
      date: "October 28, 2025",
      excerpt: "Industry recognition highlights Shift Group's innovative approach to talent placement.",
      category: "Awards"
    },
    {
      title: "Expansion into New Markets Announced",
      date: "October 10, 2025",
      excerpt: "Shift Group brings its unique recruiting model to additional cities across the United States.",
      category: "Expansion"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/press-kit.png)',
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
                Media & News
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Press{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Releases
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Latest news and announcements from Shift Group.
            </p>
          </div>
        </div>
      </section>

      {/* Press Releases List */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {pressReleases.map((release, index) => (
              <div 
                key={index}
                className="fade-in-section group cursor-pointer"
              >
                <div className="p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl bg-background">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold">
                        {release.category}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {release.date}
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </div>

                  <h3 className="text-2xl font-black mb-3 group-hover:text-blue-600 transition-colors">
                    {release.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {release.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact */}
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
          <div className="max-w-4xl mx-auto fade-in-section">
            <div className="p-12 rounded-2xl border-2 border-border bg-background text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-black">
                Media{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Contact
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                For press inquiries, interviews, or media kits, please contact our communications team.
              </p>
              <div className="space-y-2 pt-4">
                <p className="text-xl font-bold">press@shiftgroup.io</p>
                <p className="text-muted-foreground">617-693-4665</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
