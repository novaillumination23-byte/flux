import { useEffect, useRef, useState } from 'react';

interface ScrollExpandImageProps {
  imageSrc: string;
  children: React.ReactNode;
}

export default function ScrollExpandImage({ imageSrc, children }: ScrollExpandImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media) return;

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      const containerTop = window.scrollY + containerRect.top;
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;

      if (scrollTop < containerTop) {
        setIsFixed(false);
        const progress = 0;
        updateDimensions(media, progress);
      } else {
        const scrollProgress = (scrollTop - containerTop) / (container.offsetHeight - windowHeight);
        const clampedProgress = Math.min(Math.max(scrollProgress, 0), 1);

        if (clampedProgress >= 1) {
          setIsFixed(true);
        } else {
          setIsFixed(false);
        }

        updateDimensions(media, clampedProgress);
      }
    };

    const updateDimensions = (element: HTMLElement, progress: number) => {
      const minWidth = 20;
      const maxWidth = 100;
      const width = minWidth + (maxWidth - minWidth) * progress;

      const minHeight = 12;
      const maxHeight = 100;
      const height = minHeight + (maxHeight - minHeight) * progress;

      element.style.width = `${width}%`;
      element.style.height = `${height}vh`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative -mt-32">
      <div
        ref={containerRef}
        className="relative h-[120vh] overflow-hidden"
      >
        <div
          className={`${
            isFixed ? 'fixed' : 'absolute'
          } inset-0 flex items-center justify-center overflow-hidden`}
          style={{
            top: isFixed ? 0 : 'auto',
            zIndex: isFixed ? 0 : 'auto',
          }}
        >
          <div
            ref={mediaRef}
            className="rounded-lg overflow-hidden"
            style={{
              willChange: 'width, height',
              width: '20%',
              height: '12vh',
              transition: 'none',
            }}
          >
            <img
              src={imageSrc}
              alt="Flux Studio"
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          </div>
        </div>
      </div>

      {isFixed && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
}
