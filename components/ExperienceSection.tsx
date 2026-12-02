'use client';

import { useRef } from 'react';
import { EDUCATION, EXPERIENCE } from '@/src/data/portfolio';
import {
  animateCounter,
  gsap,
  registerGsapPlugins,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ghostNumeralRef = useRef<HTMLDivElement>(null);
  const accentBarRef = useRef<HTMLDivElement>(null);
  const cgpaCounterRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (ghostNumeralRef.current && sectionRef.current) {
          gsap.fromTo(
            ghostNumeralRef.current,
            { y: -70 },
            {
              y: 75,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }

        if (accentBarRef.current && sectionRef.current) {
          gsap.from(accentBarRef.current, {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        const blocks = gsap.utils.toArray<HTMLElement>('.experience-reveal-card');
        if (blocks.length > 0 && sectionRef.current) {
          gsap.from(blocks, {
            y: 28,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.12,
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        const impactRows = gsap.utils.toArray<HTMLElement>('.experience-impact-row');
        if (impactRows.length > 0 && sectionRef.current) {
          gsap.from(impactRows, {
            x: -16,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.08,
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        animateCounter(cgpaCounterRef.current, 7.47, {
          decimals: 2,
          duration: 1.35,
          trigger: sectionRef.current,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="Experience and Education"
      className="relative bg-[#F3EFEA] text-[#121212] md:min-h-[calc(100dvh-64px)] flex flex-col overflow-x-clip"
    >
      {/* Giant Highlighted Hollow-Stroke 03 in Background */}
      <div
        ref={ghostNumeralRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-4 sm:right-8 md:right-12 lg:right-16 top-10 md:top-14 font-display ghost-numeral-stroke text-[9rem] sm:text-[13rem] md:text-[16rem] lg:text-[19rem] leading-[0.86] py-2 tabular-nums will-change-transform z-0"
      >
        03
      </div>

      <div className="relative z-10 flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col">
        {/* Top Architectural Header Band */}
        <div className="border-x border-b border-[#121212]/20 px-4 sm:px-8 lg:px-12 pt-9 pb-6 md:pt-12 md:pb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span aria-hidden="true" className="w-2 h-2 bg-[#FF551A] shrink-0" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF551A] uppercase">
                03 — CAREER &amp; FOUNDATION
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5.5vw,3.1rem)] leading-[0.94] tracking-[0.015em] uppercase text-[#121212]">
              BACKGROUND &amp; CREDENTIALS
            </h2>
          </div>

          <p className="font-mono text-[11px] tracking-[0.18em] text-[#121212]/60 uppercase">
            ENTERPRISE AI • ACADEMIC CORE
          </p>
        </div>

        {/* Asymmetric Grid-Bound Editorial Ledger */}
        <div className="flex-1 border-x border-[#121212]/20 grid grid-cols-1 lg:grid-cols-12">
          {/* Left 7 Columns: Clean Architectural Timeline Ledger */}
          <article className="experience-reveal-card will-change-transform lg:col-span-7 lg:border-r border-[#121212]/20 px-4 sm:px-8 lg:px-12 py-7 sm:py-8 lg:py-10 flex flex-col justify-between">
            <div>
              {/* Accent-Barred Role Header with Animated Vertical Accent Line */}
              <div className="relative pl-4 sm:pl-5">
                <div
                  ref={accentBarRef}
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#FF551A] will-change-transform"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF551A] uppercase">
                    CURRENT ROLE
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#121212] text-[#F3EFEA] font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF551A] animate-pulse" />
                    MAY 2025 – PRESENT
                  </span>
                </div>

                <h3 className="font-display text-[28px] sm:text-[34px] leading-none tracking-[0.02em] uppercase text-[#121212] mt-3">
                  {EXPERIENCE.heading}
                </h3>
                <p className="font-sans text-[15px] sm:text-base font-bold text-[#121212] mt-2.5">
                  {EXPERIENCE.role}
                </p>
                <p className="font-mono text-xs text-[#121212]/60 tracking-[0.04em] mt-1">
                  {EXPERIENCE.organization} • {EXPERIENCE.location}
                </p>
              </div>

              {/* Interactive Hairline-Divided Numbered Deliverable Rows */}
              <ul className="mt-7 divide-y divide-[#121212]/15 border-y border-[#121212]/15">
                {EXPERIENCE.deliverables.map((item, idx) => (
                  <li
                    key={item.title}
                    className="experience-impact-row group py-4 px-2 -mx-2 flex items-start gap-4 border-l-2 border-transparent hover:border-[#FF551A] hover:bg-[#121212]/[0.03] hover:pl-3 transition-all duration-200 will-change-transform"
                  >
                    <span className="font-mono text-xs font-bold text-[#FF551A] tabular-nums pt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-200">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-sans text-[15px] font-bold text-[#121212] leading-[1.35]">
                        {item.title}
                      </h4>
                      <p className="font-sans text-sm leading-[1.58] text-[#121212]/80 mt-1">
                        {item.summary}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-0.5 border border-[#121212]/15 bg-[#FFFFFF]/70 font-mono text-[10px] font-medium text-[#121212]/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden lg:flex items-center justify-between pt-6 mt-6 font-mono text-[10.5px] tracking-[0.18em] text-[#121212]/55 uppercase">
              <span>PRODUCTION DELIVERY</span>
              <span>REACT • FASTAPI • LANGGRAPH • AZURE • GCP</span>
            </div>
          </article>

          {/* Right 5 Columns: Inverted Split Academic Panel */}
          <article className="experience-reveal-card will-change-transform lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 border-[#121212]/20">
            <div className="px-4 sm:px-8 lg:px-10 py-5 sm:py-6 border-b border-[#121212]/20 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#121212]/60 uppercase">
                ACADEMIC FOUNDATION
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#121212]/45 uppercase tabular-nums">
                2021 – 2024
              </span>
            </div>

            <div className="flex-1 px-4 sm:px-8 lg:px-10 py-7 sm:py-8 flex flex-col justify-between">
              <div>
                <div className="flex items-end justify-between gap-4 pb-5 border-b-2 border-[#121212]">
                  <h3 className="font-display text-[28px] sm:text-[34px] leading-none tracking-[0.02em] uppercase text-[#121212]">
                    {EDUCATION.heading}
                  </h3>

                  <div className="text-right shrink-0">
                    <span
                      ref={cgpaCounterRef}
                      className="block font-display text-4xl sm:text-[42px] leading-[0.85] text-[#FF551A] tabular-nums"
                    >
                      7.47
                    </span>
                    <span className="font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#121212]/65 uppercase">
                      {EDUCATION.cgpa}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-[15px] sm:text-base font-bold text-[#121212] mt-5">
                  {EDUCATION.degree}
                </p>
                <p className="font-sans text-[13px] text-[#121212]/65 mt-1">
                  {EDUCATION.institutionNote}
                </p>

                <ul className="mt-6 space-y-3.5 font-sans text-sm leading-[1.6] text-[#121212]/85">
                  {EDUCATION.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="group flex items-start gap-3 hover:translate-x-1 transition-transform duration-200"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-[#FF551A] group-hover:scale-125 transition-transform shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-[#121212]/15 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-[#121212]/50 uppercase">
                <span>ERNAKULAM, KERALA</span>
                <span>B.VOC SOFTWARE DEV</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
