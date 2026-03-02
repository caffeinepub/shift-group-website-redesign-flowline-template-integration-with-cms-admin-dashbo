import { Search, Filter, MessageSquare, CheckCircle, GraduationCap, Briefcase } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'DISCOVER',
    description: 'Candidates work to identify their new goal and purpose after sports or service.',
    type: 'candidate'
  },
  {
    icon: Filter,
    title: 'FILTER',
    description: 'Companies narrow their search to best-fit candidates via multiple parameters.',
    type: 'company'
  },
  {
    icon: MessageSquare,
    title: 'COACH',
    description: 'Candidates learn how to transfer their existing skills to the professional world.',
    type: 'candidate'
  },
  {
    icon: CheckCircle,
    title: 'EVALUATE',
    description: 'Companies watch candidate footage to find the right match of personality and skills.',
    type: 'company'
  },
  {
    icon: GraduationCap,
    title: 'TRAIN',
    description: 'Candidates learn how to tell their story and practice foundational business skills.',
    type: 'candidate'
  },
  {
    icon: Briefcase,
    title: 'HIRE',
    description: 'Candidates embark on a rewarding business career while raising the bar in new companies.',
    type: 'both'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-section">
          <p className="text-sm font-bold text-primary uppercase tracking-wider mb-4">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
            FIND YOUR NEW{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TEAM
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="fade-in-section group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative p-8 rounded-2xl border-2 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-background">
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black text-lg">
                  {index + 1}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-black mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
