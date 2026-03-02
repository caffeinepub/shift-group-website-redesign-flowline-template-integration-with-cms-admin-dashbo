import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Users, Target, TrendingUp, Award, Play } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

const benefits = [
  {
    icon: Target,
    title: 'Discover Your Path',
    description: 'Explore multiple career opportunities that align with your unique skills and experiences from athletics or military service.'
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Work with career coaches who understand your background and can help you translate your skills into corporate success.'
  },
  {
    icon: TrendingUp,
    title: 'Accelerated Growth',
    description: 'Get functional job skill training and direct introductions to top companies looking for talent like you.'
  },
  {
    icon: Award,
    title: 'Proven Success',
    description: 'Join thousands of athletes and veterans who have successfully transitioned into thriving careers through Shift Group.'
  }
];

const programSteps = [
  {
    step: '01',
    title: 'Tell Your Story',
    description: 'Share your background, experiences, and career aspirations with our team.'
  },
  {
    step: '02',
    title: 'Skills Assessment',
    description: 'Identify your transferable skills and match them with career opportunities.'
  },
  {
    step: '03',
    title: 'Training & Preparation',
    description: 'Receive targeted training in job-specific skills and interview preparation.'
  },
  {
    step: '04',
    title: 'Company Introductions',
    description: 'Get direct introductions to hiring companies actively seeking your profile.'
  }
];

const successStories = [
  {
    name: 'Marcus Johnson',
    role: 'Former College Athlete → Sales Executive',
    quote: 'Shift Group helped me realize that my competitive drive and teamwork skills were exactly what companies were looking for. Within 3 months, I landed my dream role.',
    image: '/assets/generated/team-placeholder-blue.png'
  },
  {
    name: 'Sarah Mitchell',
    role: 'Military Veteran → Operations Manager',
    quote: 'The transition from military to corporate seemed daunting, but Shift Group made it seamless. They understood my background and connected me with the right opportunities.',
    image: '/assets/generated/team-placeholder-blue.png'
  },
  {
    name: 'David Chen',
    role: 'Former Pro Athlete → Business Development',
    quote: 'I thought my playing days were over, but Shift Group showed me how to leverage my athletic career into a successful business career. Best decision I ever made.',
    image: '/assets/generated/team-placeholder-blue.png'
  }
];

const videos = [
  {
    title: 'How Shift Group Changed My Career',
    thumbnail: '/assets/generated/tech-network-blue.png',
    duration: '3:45'
  },
  {
    title: 'From the Field to the Boardroom',
    thumbnail: '/assets/generated/office-workspace-blue.png',
    duration: '5:20'
  },
  {
    title: 'Success Stories: Athletes in Business',
    thumbnail: '/assets/generated/team-placeholder-blue.png',
    duration: '4:15'
  }
];

export default function GrowYourCareerPage() {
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

  return (
    <div className="min-h-screen">
      {/* Hero Section with visual placeholder */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Hero background visual */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/hero-background-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/90" />
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">
                For Athletes & Veterans
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
                Connecting Exceptional Talent to{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Transformative Careers
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Your athletic or military background has prepared you for success in the corporate world. Let us help you make the transition.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in-delay-2">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Shift Group with supporting visuals */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
        {/* Background visual placeholder */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              Why Choose Shift Group
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Built for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Your Success
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We understand your unique background and know how to position you for success in the corporate world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card
                key={benefit.title}
                className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-black/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl font-black">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Overview with visual elements */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Supporting visual placeholder */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute bottom-0 left-0 w-full h-1/2"
            style={{
              backgroundImage: 'url(/assets/generated/section-divider-blue-transparent.png)',
              backgroundSize: 'contain',
              backgroundPosition: 'bottom',
              backgroundRepeat: 'repeat-x'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              How It Works
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Your Journey to a{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                New Career
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {programSteps.map((step, index) => (
              <div
                key={step.step}
                className="fade-in-section text-center space-y-4"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="text-6xl font-black text-blue-600/20">{step.step}</div>
                <h3 className="text-xl font-black">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 fade-in-section">
            <Button 
              size="lg" 
              className="text-lg px-10 py-7 font-bold group"
              onClick={() => navigate({ to: '/book-demo' })}
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Success Stories with image placeholders */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              Success Stories
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Real People,{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Real Results
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {successStories.map((story, index) => (
              <Card
                key={story.name}
                className="fade-in-section border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-xl overflow-hidden group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  {/* Visual placeholder for team member */}
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 mx-auto border-4 border-blue-600/20 group-hover:border-blue-600 transition-colors duration-300">
                    <img 
                      src={story.image} 
                      alt={story.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  <CardTitle className="text-xl font-black text-center">{story.name}</CardTitle>
                  <p className="text-sm text-blue-600 font-semibold text-center">{story.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic text-center">"{story.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Content Section with visual placeholders */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              Watch & Learn
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              See Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Impact
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Hear directly from candidates who have successfully transitioned their careers with Shift Group.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {videos.map((video, index) => (
              <div
                key={video.title}
                className="fade-in-section group cursor-pointer"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Video thumbnail visual placeholder */}
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg mb-4 border-2 border-border hover:border-blue-600 transition-all duration-500">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <Button size="lg" className="rounded-full w-16 h-16 p-0 group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-6 w-6 ml-1" fill="currentColor" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-lg font-black group-hover:text-blue-600 transition-colors">
                  {video.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA with background visual */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/assets/generated/office-workspace-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-black/20 to-blue-600/20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Start Your Journey?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of athletes and veterans who have successfully transitioned into thriving careers. Your next chapter starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => navigate({ to: '/book-demo' })}
              >
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
              >
                Schedule a Call
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
