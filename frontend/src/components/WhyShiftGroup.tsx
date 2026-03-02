import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function WhyShiftGroup() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 fade-in-section">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
              Why Shift Group?
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              YOUR TEAMMATE FOR{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                TOP TALENT
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              So far we've successfully trained and placed more than 600 ex-military and former athletes in business professional roles at over 200 companies. And we're just getting started.
            </p>
          </div>

          <div className="fade-in-section">
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border-2 rounded-lg px-6 hover:border-blue-600 transition-colors">
                <AccordionTrigger className="text-xl font-black hover:text-blue-600">
                  PARTNERING WITH TALENT
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We're not a recruiting service looking to replace your talent team's existing hiring processes. We're a platform of vetted talent for you to connect with and add to your funnel, optimizing the hiring process.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-2 rounded-lg px-6 hover:border-blue-600 transition-colors">
                <AccordionTrigger className="text-xl font-black hover:text-blue-600">
                  SEAMLESS TECH PLATFORM
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Our candidates are accessible at any time in Shift Connect. Filter by location, experience level, and more, tag favorites, then start and track conversations to find the right fit.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-2 rounded-lg px-6 hover:border-blue-600 transition-colors">
                <AccordionTrigger className="text-xl font-black hover:text-blue-600">
                  FOR THEM, BY THEM
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Our company is built for athletes and vets, by athletes and vets. It was built by business and talent leaders for business and talent leaders. We've sat in your seat, we understand your challenges.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="text-center mt-12 fade-in-section">
            <Button 
              size="lg" 
              className="font-bold"
              onClick={() => navigate({ to: '/about-us' })}
            >
              Our Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
