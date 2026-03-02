import { useEffect } from 'react';
import Hero from '../components/Hero';
import PlatformShowcase from '../components/PlatformShowcase';
import Stats from '../components/Stats';
import WhyShiftGroupIntro from '../components/WhyShiftGroupIntro';
import Clients from '../components/Clients';
import WhoWeServe from '../components/WhoWeServe';
import WhyShiftGroup from '../components/WhyShiftGroup';
import Testimonials from '../components/Testimonials';
import VideoResources from '../components/VideoResources';
import CTA from '../components/CTA';

export default function HomePage() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Enhanced Intersection Observer with Flowline-style thresholds
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          // Optional: unobserve after animation for performance
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all sections with fade-in class
    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter">
      <Hero />
      <PlatformShowcase />
      <Stats />
      <WhyShiftGroupIntro />
      <Clients />
      <WhoWeServe />
      <WhyShiftGroup />
      <Testimonials />
      <VideoResources />
      <CTA />
    </div>
  );
}
