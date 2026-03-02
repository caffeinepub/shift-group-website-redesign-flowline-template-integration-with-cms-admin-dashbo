import { useEffect } from 'react';
import { Trophy, Star, Award } from 'lucide-react';

export default function HallOfFamePage() {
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

  const hallOfFameMembers = [
    {
      name: "Sarah Mitchell",
      role: "Senior Account Executive",
      company: "Tech Solutions Inc.",
      background: "Former Division I Soccer Player",
      achievement: "Top performer in first year, exceeded quota by 150%",
      quote: "Shift Group helped me translate my competitive drive into corporate success."
    },
    {
      name: "Marcus Johnson",
      role: "Sales Director",
      company: "Enterprise Software Co.",
      background: "U.S. Army Veteran",
      achievement: "Built and led a team of 15 sales professionals",
      quote: "The leadership skills I developed in the military were the perfect foundation for my sales career."
    },
    {
      name: "Emily Chen",
      role: "VP of Business Development",
      company: "Financial Services Group",
      background: "Former Professional Athlete",
      achievement: "Promoted three times in four years",
      quote: "Shift Group saw potential in me that I didn't even see in myself."
    },
    {
      name: "David Rodriguez",
      role: "Regional Sales Manager",
      company: "Healthcare Technology",
      background: "Marine Corps Veteran",
      achievement: "Grew territory revenue by 200% in two years",
      quote: "The transition support was invaluable. I felt prepared and confident from day one."
    },
    {
      name: "Jessica Williams",
      role: "Enterprise Account Manager",
      company: "Cloud Services Provider",
      background: "Former College Basketball Player",
      achievement: "Closed largest deal in company history",
      quote: "My athletic background taught me resilience, and Shift Group taught me how to apply it in business."
    },
    {
      name: "Robert Taylor",
      role: "Chief Revenue Officer",
      company: "SaaS Startup",
      background: "Navy Veteran",
      achievement: "Led company from $5M to $50M in revenue",
      quote: "Shift Group doesn't just place candidates—they build careers and change lives."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/hall-of-fame-trophy.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/95" />
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Hall of{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Fame
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Celebrating the exceptional achievements of Shift Group alumni who have excelled in their corporate careers.
            </p>
          </div>
        </div>
      </section>

      {/* Hall of Fame Members */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hallOfFameMembers.map((member, index) => (
                <div 
                  key={index}
                  className="fade-in-section p-8 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl group bg-background"
                >
                  <div className="flex items-start gap-6 mb-6">
                    <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div 
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-black"
                        style={{
                          backgroundImage: 'url(/assets/generated/team-placeholder-blue.png)',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-black mb-1">{member.name}</h3>
                      <p className="text-blue-600 font-semibold mb-1">{member.role}</p>
                      <p className="text-sm text-muted-foreground">{member.company}</p>
                    </div>
                    <Star className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground/80">
                      <Award className="w-4 h-4 text-blue-600" />
                      {member.background}
                    </div>

                    <div className="p-4 rounded-xl bg-muted/50 border border-border">
                      <p className="text-sm font-bold text-blue-600 mb-2">Key Achievement</p>
                      <p className="text-sm text-foreground">{member.achievement}</p>
                    </div>

                    <blockquote className="italic text-muted-foreground border-l-4 border-blue-600 pl-4">
                      "{member.quote}"
                    </blockquote>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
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
          <div className="max-w-4xl mx-auto text-center space-y-12 fade-in-section">
            <h2 className="text-4xl md:text-5xl font-black">
              Success{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                By The Numbers
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl border-2 border-border bg-background">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent mb-2">
                  95%
                </div>
                <p className="text-muted-foreground font-semibold">
                  Placement Success Rate
                </p>
              </div>

              <div className="p-8 rounded-2xl border-2 border-border bg-background">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent mb-2">
                  $85K
                </div>
                <p className="text-muted-foreground font-semibold">
                  Average Starting Salary
                </p>
              </div>

              <div className="p-8 rounded-2xl border-2 border-border bg-background">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent mb-2">
                  2.5x
                </div>
                <p className="text-muted-foreground font-semibold">
                  Average Promotion Rate
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
