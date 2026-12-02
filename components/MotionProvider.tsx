'use client';

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  setLenisInstance,
} from '@/lib/gsap';

export default function MotionProvider() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const curtainRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // 1. Lenis smooth scroll + GSAP ScrollTrigger ticker sync
  useEffect(() => {
    registerGsapPlugins();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    setLenisInstance(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(onTick);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  // 2. Ultra-snappy (~0.65s) full-screen editorial preloader curtain
  useEffect(() => {
    const curtain = curtainRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    if (!curtain) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      curtain.style.display = 'none';
      window.dispatchEvent(new CustomEvent('akc:preloader-done'));
      ScrollTrigger.refresh();
      return;
    }

    const state = { progress: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setPreloaderDone(true);
        ScrollTrigger.refresh();
      },
    });

    tl.to(state, {
      progress: 100,
      duration: 0.36,
      ease: 'power2.out',
      onUpdate: () => {
        if (counter) {
          counter.textContent = String(Math.round(state.progress)).padStart(2, '0');
        }
      },
    });

    if (bar) {
      tl.to(
        bar,
        {
          scaleX: 1,
          duration: 0.36,
          ease: 'power2.out',
          force3D: true,
        },
        0
      );
    }

    tl.add(() => {
      window.dispatchEvent(new CustomEvent('akc:preloader-done'));
    }, 0.34);

    tl.to(
      curtain,
      {
        yPercent: -100,
        duration: 0.34,
        ease: 'power4.inOut',
        force3D: true,
      },
      0.34
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (preloaderDone) {
    return null;
  }

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#121212] text-[#F3EFEA] flex flex-col justify-between p-6 sm:p-10 pointer-events-none select-none will-change-transform"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] uppercase text-[#F3EFEA]/60">
        <span>ANAND KC — PORTFOLIO</span>
        <span>2026</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="inline-flex items-center justify-center border-2 border-[#F3EFEA] px-4 py-2 font-display text-3xl sm:text-4xl tracking-[0.06em]">
          AKC
        </div>

        <div className="text-right">
          <span
            ref={counterRef}
            className="font-display text-6xl sm:text-8xl leading-[0.85] tracking-[0.02em] text-[#FF551A] tabular-nums"
          >
            00
          </span>
          <span className="font-mono text-xs text-[#F3EFEA]/60 ml-1">%</span>
        </div>
      </div>

      <div className="w-full h-[2px] bg-[#F3EFEA]/15 overflow-hidden">
        <div
          ref={barRef}
          className="h-full w-full bg-[#FF551A] origin-left scale-x-0 will-change-transform"
        />
      </div>
    </div>
  );
}
