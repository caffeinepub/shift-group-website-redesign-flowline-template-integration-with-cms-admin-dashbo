import { useEffect } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function BlogPage() {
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

  const blogPosts = [
    {
      title: "5 Skills Athletes Bring to Sales Careers",
      excerpt: "Discover how athletic backgrounds translate directly into sales success and why companies are actively seeking former athletes.",
      author: "Sarah Mitchell",
      date: "January 5, 2026",
      category: "Career Development",
      readTime: "5 min read"
    },
    {
      title: "Transitioning from Military to Corporate: A Guide",
      excerpt: "Learn the essential steps veterans should take when transitioning from military service to corporate careers.",
      author: "Marcus Johnson",
      date: "December 28, 2025",
      category: "Career Transition",
      readTime: "7 min read"
    },
    {
      title: "Why Companies Are Hiring More Athletes",
      excerpt: "Explore the growing trend of companies actively recruiting former athletes and the competitive advantages they bring.",
      author: "Emily Chen",
      date: "December 20, 2025",
      category: "Industry Insights",
      readTime: "6 min read"
    },
    {
      title: "Building High-Performance Sales Teams",
      excerpt: "Best practices for creating and managing sales teams that consistently exceed targets and drive growth.",
      author: "David Rodriguez",
      date: "December 15, 2025",
      category: "Leadership",
      readTime: "8 min read"
    },
    {
      title: "The Power of Resilience in Business",
      excerpt: "How the resilience developed through athletics and military service becomes a competitive advantage in corporate environments.",
      author: "Jessica Williams",
      date: "December 10, 2025",
      category: "Personal Development",
      readTime: "5 min read"
    },
    {
      title: "Interview Preparation for Career Changers",
      excerpt: "Essential tips and strategies for successfully interviewing when transitioning from athletics or military to corporate roles.",
      author: "Robert Taylor",
      date: "December 5, 2025",
      category: "Career Development",
      readTime: "6 min read"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/blog-header.png)',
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
                Insights & Resources
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Shift Group{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Blog
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Career advice, industry insights, and success stories to help you navigate your professional journey.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <div 
                  key={index}
                  className="fade-in-section group cursor-pointer"
                >
                  <div className="h-full p-6 rounded-2xl border-2 border-border hover:border-blue-600 transition-all duration-300 hover:shadow-xl bg-background space-y-4">
                    <div 
                      className="aspect-video rounded-xl overflow-hidden mb-4"
                      style={{
                        backgroundImage: 'url(/assets/generated/blog-header.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-blue-600/20 to-black/20 group-hover:scale-105 transition-transform duration-300" />
                    </div>

                    <div className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold">
                      {post.category}
                    </div>

                    <h3 className="text-xl font-black group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-blue-600">
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Start Your Journey?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you're looking to transition into a new career or build your team, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/candidates' })}
              >
                For Candidates
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
                onClick={() => navigate({ to: '/companies' })}
              >
                For Companies
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
