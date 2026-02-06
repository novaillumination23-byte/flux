import { useEffect, useRef } from 'react';

interface Testimonial {
  name: string;
  title: string;
  company: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Gayana Natraj',
    title: 'Founder & CEO',
    company: 'TeaBliss',
    quote: 'Flux Studio transformed our vision into a stunning digital experience. Their attention to detail and innovative approach exceeded our expectations.',
  },
  {
    name: 'Utkarsh Chaturvedi',
    title: 'Founder & COO',
    company: 'Humax Corp. & Humax Minds',
    quote: 'Working with Flux Studio was exceptional. They delivered a world-class website that perfectly represents our brand and drives real results.',
  },
  {
    name: 'Surender Luthra',
    title: 'Founder',
    company: 'Spannick Designers by Luthras',
    quote: 'Flux Studio created a portfolio that truly showcases our design work. The quality and professionalism of their deliverables were outstanding.',
  },
];

const Testimonials = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef({ position: 0, velocity: 0, animationId: null as number | null });

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const startScroll = () => {
      const scroll = () => {
        container.scrollLeft += 0.8;
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 10) {
          container.scrollLeft = 0;
        }
        scrollRef.current.animationId = requestAnimationFrame(scroll);
      };
      scrollRef.current.animationId = requestAnimationFrame(scroll);
    };

    const timer = setTimeout(startScroll, 100);

    return () => {
      clearTimeout(timer);
      if (scrollRef.current.animationId !== null) {
        cancelAnimationFrame(scrollRef.current.animationId);
      }
    };
  }, []);

  return (
    <section className="relative z-10 py-20 px-6 before:absolute before:inset-0 before:bg-white/5 before:pointer-events-none">
      <div className="max-w-7xl mx-auto relative">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
          Testimonials
        </h2>
        <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto drop-shadow-md">
          What our clients say about our work
        </p>

        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-hidden scroll-smooth"
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="backdrop-blur-lg flex-shrink-0 w-96 p-8 rounded-xl bg-gradient-to-br from-cyan-900/30 to-teal-900/30 border border-cyan-500/40 hover:border-cyan-400/70 transition-all duration-300 shadow-lg"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-black font-bold text-lg flex-shrink-0 drop-shadow-md">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white drop-shadow-md">{testimonial.name}</p>
                    <p className="text-sm text-cyan-300 drop-shadow-sm">{testimonial.title}</p>
                    <p className="text-xs text-gray-400 drop-shadow-sm">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-gray-200 italic leading-relaxed drop-shadow-sm">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>

          <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-black to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
