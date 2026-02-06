import { useEffect, useState, useRef } from 'react';

interface StorySectionProps {
  title: string;
  description: string;
  index: number;
}

export default function StorySection({ title, description, index }: StorySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.5,
        rootMargin: '-100px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 relative z-10"
    >
      <div
        className="max-w-4xl mx-auto text-center transition-all duration-1000 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        }}
      >
        <div className="inline-block mb-6">
          <span className="text-cyan-400 text-sm font-medium tracking-[0.3em] uppercase">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight">
          {title}
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
