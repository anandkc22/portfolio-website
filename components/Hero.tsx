'use client';

import { useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import { ArrowDownRight } from 'lucide-react';
import { SITE_META } from '@/src/data/portfolio';
import anandPortrait from '@/src/assets/images/anand_kc_profile.png';
import {
  attachMagnetic,
  attachPointerLayers,
  getLenisInstance,
  gsap,
  registerGsapPlugins,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';
import { getAnchorScrollOffset } from '@/src/utils/gsapHelpers';

const STAMP_CHARS = Array.from(SITE_META.heroStampText);

const HEADLINE_STAGGER_OFFSETS = ['md:pl-0', 'md:pl-7 lg:pl-12', 'md:pl-2 lg:pl-4'] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampRingRef = useRef<HTMLDivElement>(null);
  const stampTweenRef = useRef<gsap.core.Tween | null>(null);
  const headlineBlockRef = useRef<HTMLDivElement>(null);
  const headlineMouseRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitMouseRef = useRef<HTMLDivElement>(null);
  const portraitRevealRef = useRef<HTMLDivElement>(null);
  const wireframeMouseRef = useRef<HTMLDivElement>(null);
  const ghostIndexRef = useRef<HTMLDivElement>(null);
  const ghostMouseRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    let detachPointer = () => {};
    let detachMagnetic = () => {};
    let fallbackTimer: number | null = null;
    let onPreloaderDone: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const headlineLines = gsap.utils.toArray<HTMLElement>('.hero-display-line');
        const subElements = gsap.utils.toArray<HTMLElement>('.hero-sub-reveal');
        const vGridLines = gsap.utils.toArray<HTMLElement>('.hero-grid-v');
        const hGridLines = gsap.utils.toArray<HTMLElement>('.hero-grid-h');

        const entranceTl = gsap.timeline({
          paused: true,
          defaults: { force3D: true },
        });

        if (vGridLines.length > 0) {
          entranceTl.from(
            vGridLines,
            { scaleY: 0, transformOrigin: 'top', duration: 0.9, ease: 'power3.out', stagger: 0.08 },
            0
          );
        }

        if (hGridLines.length > 0) {
          entranceTl.from(
            hGridLines,
            { scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: 'power3.out' },
            0.08
          );
        }

        entranceTl.from(
          headlineLines,
          {
            yPercent: 105,
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.09,
          },
          0.04
        );

        if (subElements.length > 0) {
          entranceTl.from(
            subElements,
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              ease: 'power3.out',
              stagger: 0.08,
            },
            0.25
          );
        }

        if (portraitRevealRef.current) {
          entranceTl.from(
            portraitRevealRef.current,
            {
              y: 44,
              scale: 0.94,
              clipPath: 'inset(14% 0% 0% 0%)',
              duration: 0.9,
              ease: 'power4.out',
            },
            0.08
          );
        }

        if (ghostIndexRef.current) {
          entranceTl.from(
            ghostIndexRef.current,
            {
              opacity: 0,
              y: 36,
              duration: 0.85,
              ease: 'power3.out',
            },
            0.2
          );
        }

        let started = false;
        const playEntrance = () => {
          if (started) return;
          started = true;
          entranceTl.play();
        };

        onPreloaderDone = playEntrance;
        window.addEventListener('akc:preloader-done', playEntrance, { once: true });
        fallbackTimer = window.setTimeout(playEntrance, 650);

        // Continuous 360-degree linear rotation on circular BUILD • 2026 • stamp badge
        if (stampRingRef.current) {
          stampTweenRef.current = gsap.to(stampRingRef.current, {
            rotation: 360,
            duration: 18,
            repeat: -1,
            ease: 'none',
            force3D: true,
          });
        }

        // ScrollTrigger parallax scrub separating headline, portrait, and faint 00 numeral
        if (sectionRef.current) {
          if (headlineBlockRef.current) {
            gsap.to(headlineBlockRef.current, {
              y: -44,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            });
          }

          if (portraitParallaxRef.current) {
            gsap.to(portraitParallaxRef.current, {
              y: 42,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            });
          }

          if (ghostIndexRef.current) {
            gsap.to(ghostIndexRef.current, {
              y: -60,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            });
          }
        }

        // Interactive multi-layer pointer parallax across hero stage
        detachPointer = attachPointerLayers(sectionRef.current, [
          { target: headlineMouseRef.current, maxX: 14, maxY: 8, duration: 0.75 },
          { target: portraitMouseRef.current, maxX: -20, maxY: -13, duration: 0.6 },
          { target: wireframeMouseRef.current, maxX: 18, maxY: 14, duration: 0.5 },
          { target: ghostMouseRef.current, maxX: 26, maxY: 18, duration: 0.85 },
        ]);

        detachMagnetic = attachMagnetic(ctaRef.current, 0.28);
      });
    }, sectionRef);

    return () => {
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      if (onPreloaderDone) window.removeEventListener('akc:preloader-done', onPreloaderDone);
      detachPointer();
      detachMagnetic();
      ctx.revert();
    };
  }, []);

  const handlePortraitEnter = () => {
    if (stampTweenRef.current) {
      gsap.to(stampTweenRef.current, { timeScale: 3.4, duration: 0.4, ease: 'power2.out' });
    }
  };

  const handlePortraitLeave = () => {
    if (stampTweenRef.current) {
      gsap.to(stampTweenRef.current, { timeScale: 1, duration: 0.6, ease: 'power2.out' });
    }
  };

  const handleScrollToProjects = (event: MouseEvent<HTMLAnchorElement>) => {
    const targetEl = document.getElementById('projects');
    if (!targetEl) return;

    event.preventDefault();
    registerGsapPlugins();

    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 64;
    const offsetY = getAnchorScrollOffset('#projects', headerHeight);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = getLenisInstance();

    if (prefersReducedMotion) {
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - offsetY;
      window.scrollTo({ top: Math.max(0, targetTop) });
    } else if (lenis) {
      lenis.scrollTo(targetEl, {
        offset: -offsetY,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      gsap.to(window, {
        duration: 0.9,
        scrollTo: { y: targetEl, offsetY, autoKill: true },
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative bg-[#F3EFEA] text-[#121212] pt-5 pb-9 md:py-0 md:h-[calc(100dvh-112px)] md:min-h-[480px] flex items-center overflow-hidden"
    >
      {/* Minimal Swiss-Editorial Architectural Grid Backdrop (Animated Hairlines) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="hero-grid-v hidden md:block absolute top-0 bottom-0 left-[56px] w-px bg-[#121212]/10 will-change-transform" />
        <div className="hero-grid-v hidden lg:block absolute top-0 bottom-0 left-[55%] w-px bg-[#121212]/[0.07] will-change-transform" />
        <div className="hero-grid-v hidden md:block absolute top-0 bottom-0 right-[56px] w-px bg-[#121212]/10 will-change-transform" />
        <div className="hero-grid-h hidden md:block absolute left-[56px] right-[56px] bottom-[28%] h-px bg-[#121212]/[0.08] will-change-transform" />

        <span className="hidden lg:block absolute left-[calc(55%-5px)] bottom-[calc(28%-10px)] font-mono text-[13px] text-[#121212]/30 select-none">
          +
        </span>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full md:h-full px-4 sm:px-5 md:px-6 flex flex-col md:flex-row md:items-center">
        {/* Mobile Margin Label */}
        <div className="md:hidden flex items-center gap-2.5 mb-3">
          <span aria-hidden="true" className="w-2 h-2 bg-[#FF551A] animate-pulse shrink-0" />
          <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#121212]/75 uppercase">
            {SITE_META.heroMarginLabel}
          </p>
        </div>

        {/* Far-Left Vertical Rotated Editorial Spine (Desktop) */}
        <div
          aria-label={SITE_META.heroMarginLabel}
          className="hidden md:flex items-center justify-center w-[32px] shrink-0 self-stretch py-6"
        >
          <span className="writing-vertical-rl rotate-180 font-mono text-[11px] font-medium tracking-[0.24em] text-[#121212]/70 uppercase whitespace-nowrap">
            {SITE_META.heroMarginLabel}
          </span>
        </div>

        {/* Asymmetric Interlocking 12-Column Stage */}
        <div className="flex-1 min-w-0 max-w-[1220px] mx-auto w-full md:pl-6 lg:pl-10 grid grid-cols-1 md:grid-cols-12 items-center gap-7 md:gap-2 lg:gap-4">
          {/* Left Zone: Asymmetric Staggered Typography + Editorial Sub-Bar */}
          <div
            ref={headlineBlockRef}
            className="md:col-span-7 flex flex-col justify-center z-20 will-change-transform"
          >
            <div ref={headlineMouseRef} className="will-change-transform">
              {/* Desktop Micro-Registration Eyebrow */}
              <div className="hero-sub-reveal hidden md:flex items-center gap-2.5 mb-4">
                <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-pulse inline-flex h-2 w-2 bg-[#FF551A]" />
                </span>
                <span className="font-mono text-[10px] lg:text-[11px] font-medium tracking-[0.22em] text-[#121212]/70 uppercase">
                  SYSTEMS ARCHITECT • KERALA, IN
                </span>
              </div>

              <h1 className="font-display uppercase text-[#121212] text-[clamp(2.6rem,12.8vw,4.1rem)] md:text-[clamp(3.35rem,5.7vw,5.6rem)] xl:text-[clamp(4.1rem,6vw,6.6rem)] leading-[0.88] tracking-[0.005em]">
                {SITE_META.heroHeadlineSegments.map((line, idx) => (
                  <span
                    key={`${line.solid}${line.outline}`}
                    className={`block overflow-hidden pb-[0.04em] -mb-[0.04em] md:whitespace-nowrap ${
                      HEADLINE_STAGGER_OFFSETS[idx] ?? ''
                    }`}
                  >
                    <span className="hero-display-line group/line block will-change-transform">
                      <span className="text-[#121212] transition-colors duration-200 group-hover/line:text-[#121212]">
                        {line.solid}
                      </span>
                      <span className="hero-outline-stroke transition-all duration-300 hover:text-[#FF551A]">
                        {line.outline}
                      </span>
                    </span>
                  </span>
                ))}
              </h1>

              {/* Lower Asymmetric Editorial Strip */}
              <div className="hero-sub-reveal mt-5 md:mt-7 pt-4 border-t border-[#121212]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-[540px]">
                <p className="font-sans text-[13.5px] md:text-[14.5px] leading-[1.58] text-[#121212]/80 max-w-[360px]">
                  {SITE_META.heroSummary}
                </p>

                <a
                  ref={ctaRef}
                  href="#projects"
                  onClick={handleScrollToProjects}
                  className="group inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#121212] hover:text-[#FF551A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
                >
                  <span>SELECTED BUILDS</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 border border-[#121212]/35 group-hover:border-[#FF551A] group-hover:bg-[#FF551A] group-hover:text-[#F3EFEA] group-hover:scale-105 transition-all duration-200">
                    <ArrowDownRight
                      className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Dedicated Zone: Interactive Multi-Layer Portrait Composition */}
          <div
            ref={portraitParallaxRef}
            className="md:col-span-5 relative z-20 flex flex-col items-center md:items-start justify-center md:-ml-2 lg:-ml-4 md:translate-y-2 will-change-transform"
          >
            {/* Subtle Hollow "00" Ghost Index with Independent Pointer Parallax */}
            <div
              ref={ghostIndexRef}
              aria-hidden="true"
              className="pointer-events-none select-none hidden md:block absolute -top-10 right-2 lg:right-4 z-0 will-change-transform"
            >
              <div
                ref={ghostMouseRef}
                className="font-display ghost-numeral-stroke text-[7.5rem] lg:text-[9.5rem] leading-[0.8] tabular-nums will-change-transform"
              >
                00
              </div>
            </div>

            <div
              ref={portraitRevealRef}
              onMouseEnter={handlePortraitEnter}
              onMouseLeave={handlePortraitLeave}
              className="group/portrait relative z-10 mx-auto md:mx-0 w-full max-w-[244px] sm:max-w-[288px] md:w-[min(100%,39dvh)] lg:w-[min(100%,41dvh)] md:max-w-[350px] will-change-transform"
            >
              {/* Minimal Architectural Offset Ghost Frame (Counters Portrait Pointer Drift) */}
              <div
                ref={wireframeMouseRef}
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 border border-[#121212]/20 group-hover/portrait:border-[#FF551A]/65 transition-colors duration-300 pointer-events-none"
              >
                <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#FF551A] group-hover/portrait:scale-150 transition-transform duration-300" />
              </div>

              <div ref={portraitMouseRef} className="relative">
                {/* Burnt-Orange Hairline L-Mark at Top-Left Corner */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-[1.5px] border-l-[1.5px] border-[#FF551A] group-hover/portrait:w-8 group-hover/portrait:h-8 transition-all duration-300 pointer-events-none z-30"
                />

                {/* Razor-Sharp 1px Chamfered Frame Holding Full-Bleed Portrait */}
                <div className="relative bg-[#121212] p-px hero-portrait-chamfer">
                  <div className="relative w-full hero-portrait-chamfer-inner bg-[#E6E1DA] overflow-hidden">
                    <Image
                      src={anandPortrait}
                      alt="Monochrome editorial studio portrait of Anand KC, Full-Stack and AI Engineer"
                      priority
                      sizes="(max-width: 768px) 300px, 350px"
                      className="block w-full h-auto aspect-[3/4] object-cover object-top grayscale contrast-105 transition-all duration-500 ease-out group-hover/portrait:scale-[1.035] group-hover/portrait:contrast-110"
                    />
                  </div>
                </div>

                {/* Vertical Coordinate Tag Along Right Edge of Frame (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center gap-2 absolute -right-7 bottom-4 writing-vertical-rl font-mono text-[9.5px] tracking-[0.2em] text-[#121212]/55 group-hover/portrait:text-[#FF551A] transition-colors duration-300 uppercase select-none"
                >
                  <span>KOCHI, IN</span>
                </div>

                {/* Lightweight Cream-Backed Circular Stamp Seal (Accelerates on Portrait Hover) */}
                <div
                  aria-label="Build 2026 stamp"
                  className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 md:-top-5 md:-right-5 z-30 w-[76px] h-[76px] sm:w-[80px] sm:h-[80px] rounded-full bg-[#F3EFEA] text-[#121212] border border-[#121212]/25 group-hover/portrait:border-[#FF551A] group-hover/portrait:scale-105 transition-all duration-300 flex items-center justify-center select-none"
                >
                  <div ref={stampRingRef} className="relative w-full h-full will-change-transform">
                    {STAMP_CHARS.map((char, idx) => {
                      const angle = (idx / STAMP_CHARS.length) * 360;
                      return (
                        <span
                          key={`${char}-${idx}`}
                          aria-hidden="true"
                          style={{
                            transform: `rotate(${angle}deg)`,
                            transformOrigin: '50% 40px',
                          }}
                          className="absolute left-1/2 top-0 -ml-[3.5px] pt-[7px] font-mono text-[7.5px] font-semibold tracking-[0.06em] uppercase text-[#121212]/80"
                        >
                          {char}
                        </span>
                      );
                    })}
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#FF551A] absolute group-hover/portrait:scale-125 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Minimal Editorial Micro-Caption Below Portrait */}
              <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#121212]/65 uppercase">
                <span>PORTRAIT • 00</span>
                <span className="sm:hidden">KOCHI, IN</span>
                <span className="hidden sm:inline text-[#121212]/45">2026 EDITION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
