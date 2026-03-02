export default function WhyShiftGroupIntro() {
  return (
    <section className="py-16 md:py-20 bg-background relative overflow-hidden transition-all duration-700 ease-fluid">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center fade-in-section">
          {/* Section Header with reduced font size for better visual hierarchy */}
          <div className="space-y-6">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-6 animate-text-reveal">
              Our Clients & Partners
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
              Elite companies that build teams with{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-black bg-clip-text text-transparent">
                Shift Group talent
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
