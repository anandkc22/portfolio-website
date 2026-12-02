'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROJECTS,
  getProjectHeading,
  type ProjectItem,
} from '@/src/data/projects';
import {
  attachPointerLayers,
  attachTiltSpotlight,
  gsap,
  pauseSmoothScroll,
  registerGsapPlugins,
  resumeSmoothScroll,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const ghostNumeralRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const headerLineRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  const card01Ref = useRef<HTMLDivElement>(null);
  const card01FaceRef = useRef<HTMLDivElement>(null);
  const card01GhostRef = useRef<HTMLDivElement>(null);

  const card02Ref = useRef<HTMLDivElement>(null);
  const card02FaceRef = useRef<HTMLDivElement>(null);
  const card02GhostRef = useRef<HTMLDivElement>(null);

  const card03Ref = useRef<HTMLDivElement>(null);
  const card03FaceRef = useRef<HTMLDivElement>(null);
  const card03GhostRef = useRef<HTMLDivElement>(null);

  const [featuredProject, secondaryProject, tertiaryProject] = PROJECTS;

  const renderModalActions = (project: ProjectItem, layout: 'mobile' | 'desktop') => {
    const isMobile = layout === 'mobile';
    const buttonWrapClass = isMobile
      ? 'flex-1 min-w-[140px] justify-center px-4 py-3'
      : 'group px-5 py-2.5';

    if (project.status === 'in-progress') {
      return (
        <div
          className={
            isMobile
              ? 'flex flex-col gap-2.5'
              : 'flex flex-wrap items-center justify-between gap-3'
          }
        >
          <div className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] text-[#F3EFEA] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap">
            <span>IN LAB — COMING SOON</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            className={`${isMobile ? 'w-full py-3' : 'px-4 py-2'} font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#121212] border border-[#121212]/30 hover:bg-[#121212] hover:text-[#F3EFEA] transition-colors cursor-pointer`}
          >
            {isMobile ? 'Close Case Study' : 'Close'}
          </button>
        </div>
      );
    }

    return (
      <div
        className={
          isMobile
            ? 'flex flex-col gap-2.5'
            : 'flex flex-wrap items-center justify-between gap-3'
        }
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonWrapClass} inline-flex items-center gap-1.5 rounded-full bg-[#FF551A] hover:bg-[#121212] text-[#F3EFEA] font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150`}
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45"
                aria-hidden="true"
              />
            </a>
          )}
          {project.githubRepoUrl && (
            <a
              href={project.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonWrapClass} inline-flex items-center gap-1.5 rounded-full bg-[#121212] hover:bg-[#FF551A] text-[#F3EFEA] font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150`}
            >
              <span>GITHUB REPO</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45"
                aria-hidden="true"
              />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedProject(null)}
          className={`${isMobile ? 'w-full py-3' : 'px-4 py-2'} font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#121212] border border-[#121212]/30 hover:bg-[#121212] hover:text-[#F3EFEA] transition-colors cursor-pointer`}
        >
          {isMobile ? 'Close Case Study' : 'Close'}
        </button>
      </div>
    );
  };

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    const cleanups: Array<() => void> = [];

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

        if (headerRef.current) {
          gsap.from(headerRef.current, {
            y: 26,
            duration: 0.7,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        if (headerLineRef.current && headerRef.current) {
          gsap.from(headerLineRef.current, {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        const projectCards = gsap.utils.toArray<HTMLElement>('.project-showcase-card');
        if (projectCards.length > 0 && cardsContainerRef.current) {
          gsap.from(projectCards, {
            y: 34,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.12,
            force3D: true,
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        // Interactive pointer-depth separation + spotlight on each card (tilt on 6-col cards only)
        const cardPairs = [
          {
            btn: card01Ref.current,
            face: card01FaceRef.current,
            ghost: card01GhostRef.current,
            maxTilt: 0,
          },
          {
            btn: card02Ref.current,
            face: card02FaceRef.current,
            ghost: card02GhostRef.current,
            maxTilt: 2.6,
          },
          {
            btn: card03Ref.current,
            face: card03FaceRef.current,
            ghost: card03GhostRef.current,
            maxTilt: 2.6,
          },
        ];

        for (const pair of cardPairs) {
          cleanups.push(
            attachPointerLayers(pair.btn, [
              { target: pair.face, maxX: 6, maxY: 5, duration: 0.4 },
              { target: pair.ghost, maxX: -8, maxY: -7, duration: 0.45 },
            ])
          );
          cleanups.push(
            attachTiltSpotlight(pair.btn, pair.face, {
              maxTilt: pair.maxTilt,
              spotlightTarget: pair.face,
            })
          );
        }
      });
    }, sectionRef);

    return () => {
      for (const cleanup of cleanups) cleanup();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    pauseSmoothScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      resumeSmoothScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#F3EFEA] text-[#121212] md:min-h-[calc(100dvh-64px)] py-10 sm:py-14 md:py-16 flex flex-col justify-center overflow-x-clip"
    >
      {/* Uncropped Hollow-Stroke 01 Backdrop Numeral */}
      <div
        ref={ghostNumeralRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-4 sm:right-8 md:right-12 lg:right-16 top-6 md:top-10 font-display ghost-numeral-stroke text-[7.5rem] sm:text-[11.5rem] md:text-[14rem] lg:text-[16rem] leading-[0.86] py-2 tabular-nums will-change-transform z-0"
      >
        01
      </div>

      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        {/* Section Header */}
        <header ref={headerRef} className="mb-7 sm:mb-9 will-change-transform">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span aria-hidden="true" className="w-2 h-2 bg-[#FF551A] shrink-0" />
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF551A] uppercase">
                  01 — SELECTED RECENT BUILDS
                </p>
              </div>
              <h2
                id="projects-heading"
                className="font-display text-[clamp(2.2rem,6vw,3.3rem)] leading-[0.94] tracking-[0.015em] uppercase text-[#121212]"
              >
                PERSONAL PROJECTS
              </h2>
            </div>

            <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#121212]/55 uppercase">
              SELECT A BUILD TO INSPECT ARCHITECTURE
            </p>
          </div>
          <div ref={headerLineRef} className="h-px w-full bg-[#121212]/15 will-change-transform" />
        </header>

        {/* Asymmetric 12-Column Editorial Bento Showcase */}
        <div ref={cardsContainerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Featured Card 01: Full-Width Obsidian Flagship */}
          {featuredProject && (
            <article className="project-showcase-card lg:col-span-12 pr-2 pb-2 will-change-transform">
              <div ref={card01Ref} className="relative group w-full text-left block">
                {/* Minimal 1px Offset Wireframe Ghost Plate */}
                <div
                  ref={card01GhostRef}
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-[8px] translate-y-[8px] bg-[#121212]/25 group-hover:bg-[#FF551A] p-px chamfer-card transition-[background-color,transform] duration-300 ease-out group-hover:translate-x-[11px] group-hover:translate-y-[11px] will-change-transform"
                >
                  <div className="w-full h-full bg-[#F3EFEA] chamfer-card-inner" />
                </div>

                {/* Obsidian Surface Card */}
                <div
                  ref={card01FaceRef}
                  className="spotlight-surface relative bg-[#121212] text-[#F3EFEA] chamfer-card p-5 sm:p-8 lg:p-9 will-change-transform overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    aria-label={`Open case study for ${featuredProject.title}`}
                    className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FF551A]"
                  />
                  <div
                    aria-hidden="true"
                    className="spotlight-sheen-dark pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
                    <div className="lg:col-span-7 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 pr-5 lg:pr-0">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF551A] uppercase tabular-nums">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF551A]" />
                          FEATURED • {featuredProject.year}
                        </span>
                        <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#F3EFEA]/50 uppercase">
                          {featuredProject.role}
                        </span>
                      </div>

                      <h3 className="font-display text-[clamp(1.75rem,4vw,2.4rem)] leading-[0.98] tracking-[0.02em] uppercase text-[#F3EFEA] group-hover:translate-x-1 transition-transform duration-300">
                        {getProjectHeading(featuredProject)}
                      </h3>

                      <p className="font-sans text-sm sm:text-[15px] leading-[1.6] text-[#F3EFEA]/80 mt-3.5 max-w-[58ch]">
                        {featuredProject.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {featuredProject.highlightPills.map((pill) => (
                          <span
                            key={pill}
                            className="inline-flex items-center px-2.5 py-1 border border-[#FF551A]/35 bg-[#FF551A]/10 font-mono text-[10.5px] font-medium text-[#F3EFEA]/90"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-4 sm:gap-5 pr-0 lg:pr-5">
                      <div className="flex flex-wrap lg:justify-end gap-1.5 sm:gap-2">
                        {featuredProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 sm:px-3 py-1 border border-[#F3EFEA]/20 bg-[#F3EFEA]/[0.05] group-hover:border-[#FF551A]/45 font-mono text-[11px] text-[#F3EFEA]/85 transition-colors duration-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                        {featuredProject.githubRepoUrl && (
                          <a
                            href={featuredProject.githubRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${featuredProject.title} GitHub repository`}
                            className="relative z-20 inline-flex items-center gap-1 rounded-full border border-[#F3EFEA]/30 hover:border-[#FF551A] hover:text-[#FF551A] text-[#F3EFEA]/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                          >
                            <span>GITHUB</span>
                            <ArrowUpRight className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF551A] group-hover:bg-[#ff6d3b] group-hover:scale-105 text-[#F3EFEA] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-all duration-200">
                          <span>{featuredProject.actionLabel}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Card 02: Equal 6-Column Crisp Gallery-White Card */}
          {secondaryProject && (
            <article className="project-showcase-card lg:col-span-6 pr-2 pb-2 flex will-change-transform">
              <div ref={card02Ref} className="relative group w-full text-left flex">
                {/* Minimal 1px Offset Wireframe Ghost Plate */}
                <div
                  ref={card02GhostRef}
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-[8px] translate-y-[8px] bg-[#121212]/25 group-hover:bg-[#FF551A] p-px chamfer-card transition-[background-color,transform] duration-300 ease-out group-hover:translate-x-[11px] group-hover:translate-y-[11px] will-change-transform"
                >
                  <div className="w-full h-full bg-[#F3EFEA] chamfer-card-inner" />
                </div>

                {/* Crisp 1px Bordered Gallery-White Card */}
                <div
                  ref={card02FaceRef}
                  className="spotlight-surface relative w-full bg-[#121212] p-px chamfer-card flex will-change-transform"
                >
                  <div className="relative w-full bg-[#FFFFFF] text-[#121212] chamfer-card-inner p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(secondaryProject)}
                      aria-label={`Open case study for ${secondaryProject.title}`}
                      className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FF551A]"
                    />
                    <div
                      aria-hidden="true"
                      className="spotlight-sheen-light pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative">
                      <div className="flex flex-wrap items-start justify-between gap-3 pr-5">
                        <div>
                          <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#FF551A] uppercase tabular-nums">
                            {secondaryProject.role} • {secondaryProject.year}
                          </span>
                          <h3 className="font-display text-[clamp(1.5rem,3.6vw,1.95rem)] leading-tight tracking-[0.02em] uppercase text-[#121212] mt-1.5 group-hover:translate-x-1 transition-transform duration-300">
                            {getProjectHeading(secondaryProject)}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121212] group-hover:bg-[#FF551A] group-hover:scale-105 text-[#F3EFEA] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-all duration-200">
                          <span>{secondaryProject.actionLabel}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <p className="font-sans text-sm sm:text-[15px] leading-[1.6] text-[#121212]/80 mt-4 max-w-[56ch]">
                        {secondaryProject.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {secondaryProject.highlightPills.map((pill) => (
                          <span
                            key={pill}
                            className="inline-flex items-center px-2.5 py-1 border border-[#FF551A]/30 bg-[#FF551A]/[0.06] font-mono text-[10.5px] font-medium text-[#121212]/90"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative mt-6 pt-4 border-t border-[#121212]/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {secondaryProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-1 border border-[#121212]/15 bg-[#F3EFEA]/70 group-hover:border-[#121212]/35 font-mono text-[11px] text-[#121212]/80 transition-colors duration-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {secondaryProject.githubRepoUrl && (
                        <a
                          href={secondaryProject.githubRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${secondaryProject.title} GitHub repository`}
                          className="relative z-20 inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#121212]/65 hover:text-[#FF551A] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                        >
                          <span>GITHUB</span>
                          <ArrowUpRight className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Card 03: Equal 6-Column Warm Architectural Stone Card */}
          {tertiaryProject && (
            <article className="project-showcase-card lg:col-span-6 pr-2 pb-2 flex will-change-transform">
              <div ref={card03Ref} className="relative group w-full text-left flex">
                {/* Minimal 1px Offset Wireframe Ghost Plate */}
                <div
                  ref={card03GhostRef}
                  data-testid="card-03-shadow"
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-[8px] translate-y-[8px] bg-[#121212]/25 group-hover:bg-[#1D4ED8] p-px chamfer-card transition-[background-color,transform] duration-300 ease-out group-hover:translate-x-[11px] group-hover:translate-y-[11px] will-change-transform"
                >
                  <div className="w-full h-full bg-[#F3EFEA] chamfer-card-inner" />
                </div>

                {/* Crisp 1px Bordered Warm-Stone Card */}
                <div
                  ref={card03FaceRef}
                  className="spotlight-surface relative w-full bg-[#121212] p-px chamfer-card flex will-change-transform"
                >
                  <div className="relative w-full bg-[#EAE4DB] text-[#121212] chamfer-card-inner p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(tertiaryProject)}
                      aria-label={`Open case study for ${tertiaryProject.title}`}
                      className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#1D4ED8]"
                    />
                    <div
                      aria-hidden="true"
                      className="spotlight-sheen-cobalt pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative">
                      <div className="flex flex-wrap items-start justify-between gap-3 pr-5">
                        <div>
                          <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#1D4ED8] uppercase tabular-nums">
                            {tertiaryProject.role} • {tertiaryProject.year}
                          </span>
                          <h3 className="font-display text-[clamp(1.5rem,3.6vw,1.95rem)] leading-tight tracking-[0.02em] uppercase text-[#121212] mt-1.5 group-hover:translate-x-1 transition-transform duration-300">
                            {getProjectHeading(tertiaryProject)}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] group-hover:bg-[#1e40af] group-hover:scale-105 text-[#F3EFEA] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-all duration-200">
                          <span>{tertiaryProject.actionLabel}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <p className="font-sans text-sm sm:text-[15px] leading-[1.6] text-[#121212]/80 mt-4">
                        {tertiaryProject.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {tertiaryProject.highlightPills.map((pill) => (
                          <span
                            key={pill}
                            className="inline-flex items-center px-2.5 py-1 border border-[#1D4ED8]/30 bg-[#1D4ED8]/[0.07] font-mono text-[10.5px] font-medium text-[#121212]/90"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative mt-6 pt-4 border-t border-[#121212]/12 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {tertiaryProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-1 border border-[#121212]/15 bg-[#F3EFEA] group-hover:border-[#1D4ED8]/40 font-mono text-[11px] text-[#121212]/80 transition-colors duration-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {tertiaryProject.githubRepoUrl && (
                        <a
                          href={tertiaryProject.githubRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${tertiaryProject.title} GitHub repository`}
                          className="relative z-20 inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#121212]/65 hover:text-[#1D4ED8] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                        >
                          <span>GITHUB</span>
                          <ArrowUpRight className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Full-Screen Scrollable Sheet on Mobile / Levitated 90%-Viewport Case Study Modal on Desktop */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            data-testid="project-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#121212]/70 backdrop-blur-xs flex items-stretch md:items-center justify-center p-0 md:p-6 lg:p-8"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`${getProjectHeading(selectedProject)} case study`}
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full h-[100dvh] md:h-auto md:w-[92vw] md:max-w-[1200px] md:max-h-[90dvh] bg-[#F3EFEA] text-[#121212] border-0 md:border-2 md:border-[#121212] md:shadow-[0_24px_64px_rgba(18,18,18,0.35)] flex flex-col overflow-hidden"
            >
              {/* Mobile Slim Sticky Navigation Bar (keeps 92%+ of viewport open for scrolling) */}
              <div className="md:hidden px-4 py-3 bg-[#121212] text-[#F3EFEA] border-b border-[#F3EFEA]/15 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-block w-2 h-2 bg-[#FF551A] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F3EFEA] truncate">
                    {getProjectHeading(selectedProject)}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedProject.githubRepoUrl && (
                    <a
                      href={selectedProject.githubRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#F3EFEA]/30 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[#F3EFEA] hover:border-[#FF551A] hover:text-[#FF551A] transition-colors"
                    >
                      <span>GITHUB</span>
                      <ArrowUpRight className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project drawer"
                    className="inline-flex items-center justify-center w-9 h-9 bg-[#F3EFEA] text-[#121212] hover:bg-[#FF551A] hover:text-[#F3EFEA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Desktop Pinned Obsidian Editorial Header */}
              <div className="hidden md:flex px-8 lg:px-10 py-6 bg-[#121212] text-[#F3EFEA] border-b border-[#121212] items-start justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-block w-2 h-2 bg-[#FF551A]" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF551A] uppercase">
                      {selectedProject.role} • {selectedProject.year}
                    </p>
                  </div>
                  <h3
                    id="project-drawer-title"
                    className="font-display text-[40px] lg:text-[42px] leading-[0.94] uppercase text-[#F3EFEA] mt-2.5"
                  >
                    {getProjectHeading(selectedProject)}
                  </h3>
                  <p className="font-sans text-sm text-[#F3EFEA]/75 mt-2.5 max-w-[68ch] leading-[1.55]">
                    {selectedProject.outcome}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project drawer"
                  className="inline-flex items-center justify-center w-11 h-11 bg-[#F3EFEA] text-[#121212] hover:bg-[#FF551A] hover:text-[#F3EFEA] hover:rotate-90 transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Unified Smooth Scrollable Sheet Content */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain"
              >
                {/* Mobile Scrollable Case Study Hero Banner */}
                <div className="md:hidden bg-[#121212] text-[#F3EFEA] px-4 sm:px-6 pt-3 pb-6 border-b border-[#121212]">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#FF551A] uppercase">
                    {selectedProject.role} • {selectedProject.year}
                  </p>
                  <h3 className="font-display text-[2.15rem] sm:text-4xl leading-[0.94] uppercase text-[#F3EFEA] mt-2">
                    {getProjectHeading(selectedProject)}
                  </h3>
                  <p className="font-sans text-[13.5px] sm:text-sm text-[#F3EFEA]/80 mt-2.5 leading-[1.55]">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-7 space-y-6 sm:space-y-8">
                  {/* 3-Column Highlight Strip */}
                  <section
                    aria-label="Key project highlights"
                    className="grid grid-cols-1 md:grid-cols-3 border border-[#121212]/20 bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#121212]/15"
                  >
                    {selectedProject.highlightPills.map((pill, idx) => (
                      <div key={pill} className="px-4 py-3.5 md:px-5 md:py-4 flex flex-col justify-between gap-1.5">
                        <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#FF551A] uppercase tabular-nums">
                          KEY PROOF • 0{idx + 1}
                        </span>
                        <span className="font-sans text-[13.5px] sm:text-sm font-semibold text-[#121212] leading-[1.4]">
                          {pill}
                        </span>
                      </div>
                    ))}
                  </section>

                  {/* Main 12-Column Case Study Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left 7 Columns: Overview, Problem/Approach, Architecture Steps */}
                    <div className="lg:col-span-7 min-w-0 space-y-6 sm:space-y-7">
                      <section aria-labelledby="drawer-arch-summary">
                        <h4
                          id="drawer-arch-summary"
                          className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#121212]/55"
                        >
                          SYSTEM OVERVIEW
                        </h4>
                        <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.68] text-[#121212]/90 mt-2">
                          {selectedProject.architecturalSummary}
                        </p>
                      </section>

                      <section
                        aria-label="Problem and architecture approach"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                      >
                        <div className="bg-[#FFFFFF] border border-[#121212]/15 p-4 sm:p-5">
                          <h4 className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#121212]/55">
                            THE PROBLEM
                          </h4>
                          <p className="font-sans text-sm leading-[1.62] text-[#121212]/85 mt-2">
                            {selectedProject.problemToSolution.problem}
                          </p>
                        </div>
                        <div className="bg-[#EAE4DB] border border-[#121212]/20 p-4 sm:p-5">
                          <h4 className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#FF551A]">
                            THE APPROACH
                          </h4>
                          <p className="font-sans text-sm leading-[1.62] text-[#121212]/90 mt-2">
                            {selectedProject.problemToSolution.solution}
                          </p>
                        </div>
                      </section>

                      <section aria-labelledby="drawer-highlights">
                        <h4
                          id="drawer-highlights"
                          className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#121212]/55 mb-3"
                        >
                          ARCHITECTURE &amp; WORKFLOW
                        </h4>
                        <div className="border-t border-[#121212]/15 divide-y divide-[#121212]/15">
                          {selectedProject.architectureHighlights.map((point, idx) => {
                            const colonIdx = point.indexOf(': ');
                            const stepTitle = colonIdx !== -1 ? point.slice(0, colonIdx) : null;
                            const stepBody = colonIdx !== -1 ? point.slice(colonIdx + 2) : point;

                            return (
                              <div key={point} className="py-3.5 flex items-start gap-3">
                                <span className="font-mono text-[11px] font-bold text-[#FF551A] tabular-nums pt-0.5 shrink-0">
                                  0{idx + 1}
                                </span>
                                <p className="font-sans text-sm leading-[1.62] text-[#121212]/85 min-w-0">
                                  {stepTitle && (
                                    <strong className="font-semibold text-[#121212]">
                                      {stepTitle}:{' '}
                                    </strong>
                                  )}
                                  {stepBody}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    </div>

                    {/* Right 5 Columns: Evaluation Results & Categorized Skills Showcase */}
                    <div className="lg:col-span-5 min-w-0 space-y-5 sm:space-y-6">
                      <section
                        aria-labelledby="drawer-metrics"
                        className="bg-[#FFFFFF] border border-[#121212]/20 p-4 sm:p-6"
                      >
                        <h4
                          id="drawer-metrics"
                          className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#121212]/60 pb-3 border-b border-[#121212]/15"
                        >
                          EVALUATION &amp; RESULTS
                        </h4>
                        <ul className="mt-4 space-y-3 font-sans text-sm leading-[1.6] text-[#121212]/85">
                          {selectedProject.verifiedMetrics.map((metric) => (
                            <li key={metric} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF551A] shrink-0"
                              />
                              <span>{metric}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section
                        aria-labelledby="drawer-stack"
                        className="bg-[#121212] text-[#F3EFEA] p-4 sm:p-6"
                      >
                        <h4
                          id="drawer-stack"
                          className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#FF551A] pb-3 border-b border-[#F3EFEA]/15"
                        >
                          SKILLS &amp; ARCHITECTURE STACK
                        </h4>
                        <div className="mt-4 space-y-4">
                          {selectedProject.stackGroups.map((group) => (
                            <div key={group.category}>
                              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F3EFEA]/55 mb-2">
                                {group.category}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {group.items.map((item) => (
                                  <span
                                    key={item}
                                    className="inline-flex items-center px-2.5 py-1 border border-[#F3EFEA]/20 bg-[#F3EFEA]/[0.06] font-mono text-[11px] text-[#F3EFEA]/90 leading-snug"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>

                  {/* Mobile In-Flow Action Footer (scrolls cleanly at bottom without stealing viewport height) */}
                  <div className="md:hidden pt-5 pb-6 border-t border-[#121212]/20">
                    {renderModalActions(selectedProject, 'mobile')}
                  </div>
                </div>
              </div>

              {/* Desktop Pinned Action Footer */}
              <div className="hidden md:block px-8 lg:px-10 py-5 border-t border-[#121212]/20 bg-[#F3EFEA] shrink-0">
                {renderModalActions(selectedProject, 'desktop')}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
