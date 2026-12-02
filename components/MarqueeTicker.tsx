'use client';

import { useRef } from 'react';
import { STACK_TICKER_ITEMS } from '@/src/data/portfolio';
import { gsap, ScrollTrigger, registerGsapPlugins, useIsomorphicLayoutEffect } from '@/lib/gsap';
import { TICKER_BASE_SCALE, computeTickerTimeScale } from '@/src/utils/gsapHelpers';

export default function MarqueeTicker() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopTweenRef = useRef<gsap.core.Tween | null>(null);

  const trackItems = [...STACK_TICKER_ITEMS, ...STACK_TICKER_ITEMS];

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!trackRef.current) return;

        const loopTween = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
          force3D: true,
        });
        loopTweenRef.current = loopTween;

        let settleTween: gsap.core.Tween | null = null;
        let skewTween: gsap.core.Tween | null = null;

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            const targetScale = computeTickerTimeScale(velocity);

            if (trackRef.current) {
              const skew = Math.max(-4.5, Math.min(4.5, velocity / 360));
              if (Math.abs(skew) > 0.25) {
                skewTween?.kill();
                gsap.set(trackRef.current, { skewX: skew });
                skewTween = gsap.to(trackRef.current, {
                  skewX: 0,
                  duration: 0.75,
                  ease: 'power3.out',
                  overwrite: 'auto',
                });
              }
            }

            if (targetScale <= TICKER_BASE_SCALE + 0.02) return;

            settleTween?.kill();
            loopTween.timeScale(targetScale);

            settleTween = gsap.to(loopTween, {
              timeScale: TICKER_BASE_SCALE,
              duration: 0.85,
              ease: 'power3.out',
              overwrite: true,
            });
          },
        });
      });
    }, sectionRef);

    return () => {
      loopTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleMouseEnter = () => {
    if (loopTweenRef.current) {
      gsap.to(loopTweenRef.current, { timeScale: 0.25, duration: 0.4, ease: 'power2.out' });
    }
  };

  const handleMouseLeave = () => {
    if (loopTweenRef.current) {
      gsap.to(loopTweenRef.current, {
        timeScale: TICKER_BASE_SCALE,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Core technology stack"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-full bg-[#121212] text-[#F3EFEA] border-y border-[#F3EFEA]/10 py-3 md:py-0 md:h-12 flex items-center overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="flex items-center shrink-0"
          >
            {trackItems.map((item, idx) => (
              <div
                key={`${copyIndex}-${item}-${idx}`}
                className="group flex items-center shrink-0 cursor-default"
              >
                <span className="font-display text-[20px] sm:text-[22px] md:text-[24px] leading-none tracking-[0.04em] uppercase text-[#F3EFEA] group-hover:text-[#FF551A] group-hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap px-4 md:px-5">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#FF551A] group-hover:scale-125 transition-transform duration-200 shrink-0"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
