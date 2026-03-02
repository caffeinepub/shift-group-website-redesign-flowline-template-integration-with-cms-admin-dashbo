import { useEffect } from 'react';
import { Calendar, Bell } from 'lucide-react';

export default function AnnouncementsPage() {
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

  const announcements = [
    {
      title: "New Career Development Webinar Series",
      date: "January 8, 2026",
      type: "Event",
      content: "Join us for our monthly webinar series featuring industry experts, successful alumni, and career development workshops. Register now for our January session on 'Mastering the Sales Interview'.",
      priority: "high"
    },
    {
      title: "Platform Maintenance Scheduled",
      date: "January 6, 2026",
      type: "System",
      content: "Our platform will undergo scheduled maintenance on January 12th from 2:00 AM to 4:00 AM EST. During this time, some features may be temporarily unavailable.",
      priority: "medium"
    },
    {
      title: "Holiday Office Hours",
      date: "December 22, 2025",
      type: "Company",
      content: "Shift Group offices will be closed December 24-26 and December 31-January 1. Our team will return on January 2nd. Emergency support remains available.",
      priority: "medium"
    },
    {
      title: "New Partnership Opportunities Available",
      date: "December 15, 2025",
      type: "Partnership",
      content: "We're expanding our partnership program to include additional universities and military transition programs. Contact our partnerships team to learn more.",
      priority: "high"
    },
    {
      title: "Q4 Success Metrics Released",
      date: "December 10, 2025",
      type: "Company",
      content: "Shift Group achieved record placement numbers in Q4 2025, with 95% of candidates placed within 90 days. Thank you to our amazing community!",
      priority: "low"
    },
    {
      title: "Enhanced Resume Builder Tool Launch",
      date: "November 28, 2025",
      type: "Product",
      content: "Our new AI-powered resume builder is now available to all candidates. Create professional, ATS-optimized resumes tailored to your target roles.",
      priority: "high"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-blue-600/10 text-blue-600 border-blue-600/20';
      case 'medium':
        return 'bg-yellow-600/10 text-yellow-600 border-yellow-600/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/announcement-megaphone.png)',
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
                  <Bell className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Company{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Announcements
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Stay updated with the latest news, events, and important information from Shift Group.
            </p>
          </div>
        </div>
      </section>

      {/* Announcements List */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {announcements.map((announcement, index) => (
              <div 
                key={index}
                className="fade-in-section"
              >
                <div className={`p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-xl ${getPriorityColor(announcement.priority)}`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="inline-block px-3 py-1 rounded-full bg-background/50 text-xs font-bold">
                        {announcement.type}
                      </div>
                      <div className="flex items-center gap-2 text-sm opacity-80">
                        <Calendar className="w-4 h-4" />
                        {announcement.date}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black mb-3">
                    {announcement.title}
                  </h3>

                  <p className="leading-relaxed opacity-90">
                    {announcement.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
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
                Stay{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Informed
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Subscribe to receive important announcements, event invitations, and company updates directly to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full px-6 py-3 rounded-lg border-2 border-border bg-background focus:border-blue-600 focus:outline-none transition-colors"
                />
                <button className="w-full sm:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-black text-white font-bold hover:shadow-lg transition-all whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
