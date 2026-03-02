import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'JASMINE SMITH',
    role: 'Account Executive at Faye',
    background: 'Southern Methodist Basketball',
    image: '/assets/generated/team-placeholder.png',
    quote: 'Shift Group was pivotal for me. It was a daunting feat to apply for SDR roles in this competitive market, but after two months of working with the team I landed my first role! Shift Group takes care of you, and I\'m grateful to call myself an alum!'
  },
  {
    name: 'MAC HELMSWORTH',
    role: 'Account Executive at Ritten',
    background: 'US Special Forces Veteran',
    image: '/assets/generated/team-placeholder.png',
    quote: 'Transitioning out of the Army has been one of the most stressful and challenging experiences in my life. Their team is so passionate about helping vets translate their experiences and skills and setting them up for success. Anyone considering a new career after military service would be out of their mind not to check out Shift Group. Thank you again from the bottom of my heart.'
  },
  {
    name: 'MORGAN GROSS',
    role: 'SDR at Limble',
    background: 'University of South Florida Softball',
    image: '/assets/generated/team-placeholder.png',
    quote: 'Shift Group is like doing a Master\'s in Business! They give you an in-depth understanding of what the job is actually like and they help you to understand how important your valuable athletic/military experience is to being successful in this industry.'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="fade-in-section border-2 hover:border-primary transition-all duration-300 hover:shadow-2xl"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8 space-y-6">
                <Quote className="h-10 w-10 text-primary/30" />
                <p className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-4 pt-4 border-t">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-black text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-primary font-semibold">{testimonial.background}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
