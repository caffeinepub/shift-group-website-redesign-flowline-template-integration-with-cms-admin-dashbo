import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

const videos = [
  {
    title: 'Alumni Spotlight - Cori Lynn Deason',
    thumbnail: '/assets/generated/team-placeholder-blue.png',
    category: 'Candidate Testimonial'
  },
  {
    title: 'Hiring Partner Testimonial',
    thumbnail: '/assets/generated/office-workspace-blue.png',
    category: 'Company Success'
  },
  {
    title: 'Introducing Shift Connect',
    thumbnail: '/assets/generated/tech-network-blue.png',
    category: 'Platform Demo'
  }
];

export default function VideoResources() {
  return (
    <section id="resources" className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in-section">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">
            Video Resources
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
            SEE HOW WE'RE{' '}
            <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
              CHANGING LIVES
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {videos.map((video, index) => (
            <div
              key={video.title}
              className="fade-in-section group cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg mb-4">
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
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {video.category}
                </p>
                <h3 className="text-lg font-black group-hover:text-blue-600 transition-colors">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
