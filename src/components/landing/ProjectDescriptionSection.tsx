import React, { useEffect, useRef, useState } from 'react';

export const ProjectDescriptionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="project-description-heading"
      className="relative z-20 w-full py-16 md:py-24 px-4 md:px-12 lg:px-16 mt-auto bg-black/35 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto flex justify-center">
        <div
          className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14 text-center overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(4, 10, 18, 0.56) 0%, rgba(7, 20, 34, 0.40) 55%, rgba(8, 34, 55, 0.30) 100%)',
            backdropFilter: 'blur(14px) saturate(125%)',
            WebkitBackdropFilter: 'blur(14px) saturate(125%)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 20px 60px rgba(0, 0, 0, 0.32)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            filter: isVisible ? 'blur(0)' : 'blur(8px)',
            transition: 'all 900ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Subtle Top Edge Glass Highlight */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-70 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.38), rgba(186, 230, 253, 0.28), transparent)',
            }}
          />

          <h2
            id="project-description-heading"
            className="text-xl sm:text-2xl md:text-3xl font-light tracking-[0.2em] text-white uppercase mb-4 md:mb-5"
          >
            BUILT FOR BETTER CITIES.
          </h2>

          <p className="mx-auto max-w-[780px] text-sm sm:text-base md:text-lg font-light tracking-wide leading-relaxed text-[#bae6fd]/90">
            hawkEYE connects citizens, authorities, and local service providers through a unified platform to identify urban issues, coordinate action, and drive real-world solutions.
          </p>
        </div>
      </div>
    </section>
  );
};
