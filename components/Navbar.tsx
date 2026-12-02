'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '@/src/data/portfolio';
import {
  attachMagnetic,
  attachTextScramble,
  getLenisInstance,
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';
import { extractHashTargetId, getAnchorScrollOffset } from '@/src/utils/gsapHelpers';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const cvRef = useRef<HTMLAnchorElement>(null);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      cleanups.push(attachMagnetic(logoRef.current, 0.2));
      cleanups.push(attachMagnetic(cvRef.current, 0.32));

      const navLinks = gsap.utils.toArray<HTMLAnchorElement>('.nav-scramble-link');
      for (const linkEl of navLinks) {
        const text = linkEl.dataset.label ?? linkEl.textContent ?? '';
        cleanups.push(attachTextScramble(linkEl, linkEl, text));
      }

      // Live scroll progress bar along bottom edge of sticky header
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              start: 0,
              end: 'max',
              scrub: 0.15,
            },
          }
        );
      }

      // Active section tracking for primary navigation
      for (const link of NAV_LINKS) {
        const id = extractHashTargetId(link.href);
        if (!id) continue;
        const targetEl = document.getElementById(id);
        if (!targetEl) continue;

        ScrollTrigger.create({
          trigger: targetEl,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveHref(link.href),
          onEnterBack: () => setActiveHref(link.href),
        });
      }

      const topEl = document.getElementById('top');
      if (topEl) {
        ScrollTrigger.create({
          trigger: topEl,
          start: 'top top',
          end: 'bottom 42%',
          onEnter: () => setActiveHref(''),
          onEnterBack: () => setActiveHref(''),
        });
      }
    }, headerRef);

    return () => {
      for (const cleanup of cleanups) cleanup();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = extractHashTargetId(href);
    if (!targetId) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    event.preventDefault();
    setMobileMenuOpen(false);
    registerGsapPlugins();

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
    const offsetY = getAnchorScrollOffset(href, headerHeight);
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

    if (window.history?.replaceState) {
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-[#F3EFEA]/95 backdrop-blur-sm border-b border-[#121212]/20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Pure Black & White Architectural AKC Monogram Logo */}
        <a
          ref={logoRef}
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          aria-label="AKC — Back to top"
          className="group inline-flex items-stretch h-9 md:h-10 border-[1.5px] border-[#121212] bg-[#FFFFFF] shrink-0 select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212]"
        >
          <span className="inline-flex items-center justify-center bg-[#121212] text-[#FFFFFF] px-2.5 md:px-3 font-display text-[21px] md:text-[24px] leading-none tracking-[0.03em] uppercase transition-colors duration-200 group-hover:bg-[#FFFFFF] group-hover:text-[#121212]">
            A
          </span>
          <span className="inline-flex items-center justify-center bg-[#FFFFFF] text-[#121212] px-2.5 md:px-3 font-display text-[21px] md:text-[24px] leading-none tracking-[0.04em] uppercase border-l-[1.5px] border-[#121212] transition-colors duration-200 group-hover:bg-[#121212] group-hover:text-[#FFFFFF]">
            KC
          </span>
        </a>

        {/* Zone 2: Centered Uppercase Navigation Links with Active Scroll Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-11"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                data-label={link.label}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className={`nav-scramble-link font-sans text-[12px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 relative py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#FF551A] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#FF551A] after:w-full'
                    : 'text-[#121212] hover:text-[#FF551A] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Solid Black CV Pill CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            ref={cvRef}
            href={SITE_META.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#121212] text-[#F3EFEA] px-4 sm:px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 hover:bg-[#FF551A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
          >
            <span>CV</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#121212] border border-[#121212]/25 hover:bg-[#121212] hover:text-[#F3EFEA] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-[2px] w-full bg-[#FF551A] origin-left scale-x-0 will-change-transform"
      />

      {/* Overlay Mobile Navigation Drawer (avoids pushing page layout down on toggle) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden absolute left-0 right-0 top-full z-30 border-t border-b border-[#121212]/20 bg-[#F3EFEA]/98 backdrop-blur-md shadow-[0_18px_40px_rgba(18,18,18,0.16)] px-4 sm:px-6 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#121212]/10">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className={`group flex items-center justify-between py-3.5 font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                      isActive ? 'text-[#FF551A]' : 'text-[#121212] hover:text-[#FF551A]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:opacity-100 ${
                        isActive ? 'opacity-100 text-[#FF551A]' : 'opacity-50'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
