'use client';

import { useRef, useState } from 'react';
import {
  CAPABILITIES,
  CAPABILITY_FILTERS,
  getCapabilityFilterState,
  type CapabilityFilterId,
} from '@/src/data/portfolio';
import {
  animateCounter,
  attachTiltSpotlight,
  gsap,
  registerGsapPlugins,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const techCountRef = useRef<HTMLSpanElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<CapabilityFilterId>('all');
  const totalSkillCount = CAPABILITIES.reduce((sum, item) => sum + item.skills.length, 0);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const blocks = gsap.utils.toArray<HTMLElement>('.capability-reveal-block');
        const skillChips = gsap.utils.toArray<HTMLElement>('.capability-skill-chip');

        if (blocks.length > 0 && sectionRef.current) {
          gsap.from(blocks, {
            y: 26,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.09,
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              once: true,
            },
          });

          for (const block of blocks) {
            cleanups.push(
              attachTiltSpotlight(block, block, {
                maxTilt: 0,
                spotlightTarget: block,
              })
            );
          }
        }

        if (skillChips.length > 0 && sectionRef.current) {
          gsap.from(skillChips, {
            y: 10,
            scale: 0.96,
            duration: 0.45,
            ease: 'power2.out',
            stagger: 0.014,
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        animateCounter(techCountRef.current, totalSkillCount, {
          decimals: 0,
          duration: 1.2,
          trigger: sectionRef.current,
        });
      });
    }, sectionRef);

    return () => {
      for (const cleanup of cleanups) cleanup();
      ctx.revert();
    };
  }, [totalSkillCount]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F3EFEA]"
    >
      {/* Stepped Architectural Dark Transition Sized to At Least Single Screen Height on Desktop */}
      <div className="bg-[#121212] text-[#F3EFEA] md:capabilities-step-notch md:min-h-[calc(100dvh-64px)] flex flex-col">
        <div className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col">
          <div className="flex-1 md:border-x md:border-[#F3EFEA]/15 grid grid-cols-1 md:grid-cols-[20%_80%]">
            {/* Shrunk Left 20% Column: Burnt-Orange 02, Rotated Spine & Live Counter */}
            <div className="border-b md:border-b-0 md:border-r border-[#F3EFEA]/15 px-0 sm:px-5 md:px-6 pt-8 pb-5 md:pt-12 md:pb-8 flex flex-col justify-between gap-4 md:gap-6">
              <div className="flex flex-row md:flex-col items-end md:items-start justify-between gap-4 md:gap-7">
                <div
                  aria-hidden="true"
                  className="font-display text-6xl sm:text-7xl md:text-[84px] lg:text-[96px] leading-[0.86] text-[#FF551A] tabular-nums select-none"
                >
                  02
                </div>
                <div className="flex flex-col items-end md:items-start gap-1">
                  <p className="md:writing-vertical-rl md:rotate-180 font-mono text-[11px] sm:text-xs font-medium tracking-[0.24em] md:tracking-[0.28em] text-[#F3EFEA]/55 uppercase md:ml-1">
                    TECHNICAL SKILLS
                  </p>
                  <span className="md:hidden font-mono text-[10px] tracking-[0.16em] text-[#F3EFEA]/45 uppercase tabular-nums">
                    0{CAPABILITIES.length} PILLARS • {totalSkillCount} TECH
                  </span>
                </div>
              </div>

              {/* Live Animated Metrics Strip */}
              <div className="hidden md:flex flex-col gap-2 border-t border-[#F3EFEA]/15 pt-4 font-mono text-[10px] tracking-[0.16em] uppercase tabular-nums">
                <span className="text-[#FF551A]">
                  {String(CAPABILITIES.length).padStart(2, '0')} PILLARS
                </span>
                <span className="text-[#F3EFEA]/70">
                  <span ref={techCountRef}>{totalSkillCount}</span> TECHNOLOGIES
                </span>
              </div>
            </div>

            {/* Right 80% Column: Compact Header + Interactive 2x2 Capability Matrix */}
            <div className="px-0 sm:px-5 md:px-8 lg:px-10 pt-6 pb-8 md:pt-12 md:pb-8 flex flex-col min-h-0">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 md:pb-5 shrink-0">
                <div>
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#FF551A] uppercase mb-1.5">
                    CORE STACK &amp; ARCHITECTURE
                  </p>
                  <h2
                    id="capabilities-heading"
                    className="font-display text-[clamp(2rem,5.2vw,3rem)] leading-[0.94] tracking-[0.015em] uppercase text-[#F3EFEA]"
                  >
                    ENGINEERING CAPABILITIES
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Filter capabilities by domain"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {CAPABILITY_FILTERS.map((filter) => {
                    const isSelected = activeFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setActiveFilter(filter.id)}
                        aria-pressed={isSelected}
                        className={`px-3 py-2 sm:py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                          isSelected
                            ? 'bg-[#FF551A] text-[#F3EFEA] border-[#FF551A]'
                            : 'bg-transparent text-[#F3EFEA]/65 border-[#F3EFEA]/20 hover:border-[#FF551A]/60 hover:text-[#F3EFEA]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-1 grid grid-cols-1 sm:grid-cols-2 border-t border-[#F3EFEA]/15 min-h-0"
              >
                {CAPABILITIES.map((category, idx) => {
                  const isTopRow = idx < 2;
                  const isLeftCol = idx % 2 === 0;
                  const filterState = getCapabilityFilterState(category.filterId, activeFilter);
                  const isFocused =
                    hoveredIndex === category.index || filterState === 'highlighted';
                  const isDimmed =
                    (hoveredIndex !== null && hoveredIndex !== category.index) ||
                    (hoveredIndex === null && filterState === 'dimmed');

                  return (
                    <div
                      key={category.index}
                      onMouseEnter={() => setHoveredIndex(category.index)}
                      className={`spotlight-surface capability-reveal-block relative overflow-hidden will-change-transform flex flex-col justify-between px-0 py-5 sm:p-5 lg:p-6 transition-all duration-300 ${
                        isTopRow
                          ? 'border-b border-[#F3EFEA]/15'
                          : 'border-b sm:border-b-0 border-[#F3EFEA]/15 last:border-b-0'
                      } ${isLeftCol ? 'sm:border-r sm:border-[#F3EFEA]/15' : ''} ${
                        isFocused
                          ? 'bg-[#FF551A]/[0.06]'
                          : isDimmed
                            ? 'opacity-35'
                            : 'opacity-100'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`spotlight-sheen-dark pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                          isFocused ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span
                            className={`font-mono text-[11px] font-semibold tracking-[0.18em] tabular-nums transition-transform duration-200 ${
                              isFocused ? 'text-[#FF551A] translate-x-1' : 'text-[#FF551A]'
                            }`}
                          >
                            {category.index}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.16em] text-[#F3EFEA]/40 uppercase tabular-nums">
                            {String(category.skills.length).padStart(2, '0')} ITEMS
                          </span>
                        </div>

                        <h3
                          className={`font-display text-[20px] sm:text-[22px] lg:text-[24px] leading-tight tracking-[0.02em] uppercase text-[#F3EFEA] transition-transform duration-200 ${
                            isFocused ? 'translate-x-1' : ''
                          }`}
                        >
                          {category.title}
                        </h3>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="capability-skill-chip inline-flex items-center px-2.5 py-1 border border-[#F3EFEA]/18 bg-[#F3EFEA]/[0.04] font-mono text-[11px] font-medium text-[#F3EFEA]/85 tracking-[0.01em] hover:border-[#FF551A] hover:bg-[#FF551A]/15 hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-150 cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
