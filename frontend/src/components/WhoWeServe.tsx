import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Building2, GraduationCap, ArrowRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

const services = [
  {
    icon: Users,
    title: 'CANDIDATES',
    subtitle: 'Former athletes, coaches, and military veterans.',
    features: [
      'Tell Your Story',
      'Discover Multiple Career Paths',
      'Functional Job Skill Training',
      'Direct Company Introductions'
    ],
    cta: 'Learn More',
    gradient: 'from-blue-600/20 to-black/20',
    path: '/candidates',
    image: '/assets/generated/team-placeholder-blue.png'
  },
  {
    icon: Building2,
    title: 'COMPANIES',
    subtitle: 'Business and talent leaders in any industry.',
    features: [
      '<3% Candidate Attrition',
      '3X Faster Ramp Time',
      '60% Less Time Spent Sourcing',
      'No Resume Overload'
    ],
    cta: 'Start Hiring',
    gradient: 'from-black/20 to-blue-600/20',
    path: '/companies',
    image: '/assets/generated/office-workspace-blue.png'
  },
  {
    icon: GraduationCap,
    title: 'PARTNERS',
    subtitle: 'Teams, athletic organizations, and veteran orgs.',
    features: [
      'NIL Education - Selling Your Story',
      'Network Like a Pro',
      'Transition Planning & Execution',
      'Career Coaching'
    ],
    cta: 'Learn More',
    gradient: 'from-blue-600/20 to-black/20',
    path: '/about-us',
    image: '/assets/generated/tech-network-blue.png'
  }
];

export default function WhoWeServe() {
  const navigate = useNavigate();

  return (
    <section id="who-we-serve" className="py-24 md:py-40 relative overflow-hidden">
      {/* Decorative background with visual placeholder */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600 rounded-full blur-3xl" />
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
        <div className="text-center mb-20 fade-in-section">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-6 animate-text-reveal">
            Who We Serve
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            Connecting Exceptional Talent to{' '}
            <span className="block mt-2 bg-gradient-to-r from-blue-600 via-blue-500 to-black bg-clip-text text-transparent">
              Transformative Careers
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`fade-in-section depth-layer-${index + 1} border-2 hover:border-blue-600 transition-all duration-700 hover:shadow-2xl card-hover-lift group backdrop-blur-sm bg-card/50 overflow-hidden`}
            >
              {/* Visual placeholder for service image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              
              <CardHeader>
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-700 -mt-10 relative z-10 border-4 border-card`}>
                  <service.icon className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-black tracking-tight">{service.title}</CardTitle>
                <CardDescription className="text-base font-semibold">{service.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 stagger-fade-in">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground uppercase tracking-wide font-medium">
                      • {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full font-bold group/btn button-magnetic shadow-lg"
                  onClick={() => navigate({ to: service.path })}
                >
                  {service.cta}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
