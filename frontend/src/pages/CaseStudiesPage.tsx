import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, Target, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useGetPublishedCaseStudies } from '@/hooks/useQueries';

export default function CaseStudiesPage() {
  const navigate = useNavigate();
  const { data: caseStudies = [], isLoading } = useGetPublishedCaseStudies();
  const [expandedStudy, setExpandedStudy] = useState<string | null>(null);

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

  const scrollToStudy = (id: string) => {
    const element = document.getElementById(`study-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setExpandedStudy(id);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/case-study-infographic.dim_1000x700.png)',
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
                Success Stories
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                Case{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Studies
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              How Companies Win with Shift Group Talent
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in-delay-2">
              At Shift Group, we help high-growth companies build elite business development teams by placing high-character, high-performance talent—including former athletes and military veterans—into roles where they can thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study Cards Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading case studies...</p>
              </div>
            ) : caseStudies.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No case studies available yet.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                  {caseStudies.map((study, index) => (
                    <div 
                      key={study.id}
                      className="fade-in-section group cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                      onClick={() => scrollToStudy(study.id)}
                    >
                      <div className="h-full rounded-2xl border-2 border-border bg-background overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-600/20 hover:-translate-y-2">
                        <div 
                          className="aspect-video relative overflow-hidden"
                          style={{
                            backgroundImage: study.logo ? `url(${study.logo.url})` : 'url(/assets/generated/case-study-corporate.dim_800x450.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-black/30 group-hover:from-blue-600/40 group-hover:to-black/40 transition-all duration-300" />
                        </div>
                        
                        <div className="p-6 space-y-4">
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                            {study.companyName}
                          </p>
                          <h3 className="text-xl font-black leading-tight group-hover:text-blue-600 transition-colors">
                            {study.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {study.summary}
                          </p>
                          <Button 
                            variant="ghost" 
                            className="w-full group/btn font-bold"
                          >
                            Read Full Case Study
                            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Detailed Case Studies */}
                <div className="space-y-24">
                  {caseStudies.map((study, index) => (
                    <div 
                      key={study.id}
                      id={`study-${study.id}`}
                      className="fade-in-section scroll-mt-24"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <div className="space-y-6 lg:sticky lg:top-24">
                          <div>
                            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
                              {study.companyName}
                            </p>
                            <h2 className="text-3xl md:text-4xl font-black mb-4">
                              {study.title}
                            </h2>
                            <p className="text-lg text-muted-foreground">
                              {study.summary}
                            </p>
                          </div>

                          <div 
                            className="aspect-video rounded-2xl border-2 border-border overflow-hidden"
                            style={{
                              backgroundImage: study.image ? `url(${study.image.url})` : 'url(/assets/generated/case-study-meeting.dim_800x450.png)',
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }}
                          >
                            <div className="w-full h-full bg-gradient-to-br from-blue-600/20 to-black/20" />
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            {study.metrics.slice(0, 3).map((metric, idx) => (
                              <div key={idx} className="p-4 rounded-xl border-2 border-border bg-background text-center">
                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                                  {metric}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-8">
                          <div className="space-y-6">
                            <div className="p-6 rounded-2xl border-2 border-border bg-background">
                              <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-600/10">
                                  <Target className="w-6 h-6 text-blue-600" />
                                </div>
                                The Challenge
                              </h3>
                              <p className="text-muted-foreground leading-relaxed">
                                {study.challenge}
                              </p>
                            </div>

                            <div className="p-6 rounded-2xl border-2 border-border bg-background">
                              <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-600/10">
                                  <Users className="w-6 h-6 text-blue-600" />
                                </div>
                                The Solution
                              </h3>
                              <p className="text-muted-foreground leading-relaxed">
                                {study.solution}
                              </p>
                            </div>

                            <div className="p-6 rounded-2xl border-2 border-border bg-background">
                              <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-600/10">
                                  <TrendingUp className="w-6 h-6 text-blue-600" />
                                </div>
                                The Results
                              </h3>
                              <p className="text-muted-foreground leading-relaxed mb-4">
                                {study.results}
                              </p>
                              <div className="space-y-2">
                                {study.metrics.map((metric, idx) => (
                                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                                    <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm font-medium">{metric}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {study.testimonial && (
                              <div className="p-6 rounded-2xl border-2 border-blue-600/20 bg-gradient-to-br from-blue-600/5 to-background">
                                <div className="flex gap-2 mb-4">
                                  <div className="text-4xl text-blue-600 font-black leading-none">"</div>
                                </div>
                                <p className="text-muted-foreground italic leading-relaxed">
                                  {study.testimonial}
                                </p>
                              </div>
                            )}
                          </div>

                          <Button 
                            variant="outline" 
                            className="w-full font-bold"
                            onClick={() => setExpandedStudy(expandedStudy === study.id ? null : study.id)}
                          >
                            {expandedStudy === study.id ? (
                              <>
                                Collapse Details
                                <ChevronUp className="ml-2 h-4 w-4" />
                              </>
                            ) : (
                              <>
                                View More Details
                                <ChevronDown className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>

                      {index < caseStudies.length - 1 && (
                        <div className="mt-24 border-t-2 border-border" />
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url(/assets/generated/tech-network-blue.dim_1000x600.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Want to learn more about{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                how we help teams hire for impact?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Build a team that wins - Talk with our team today!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Connect With Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
                onClick={() => navigate({ to: '/companies' })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
