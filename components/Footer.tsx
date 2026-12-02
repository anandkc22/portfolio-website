'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { FOOTER_LINKS, SITE_META } from '@/src/data/portfolio';
import {
  attachMagnetic,
  attachPointerLayers,
  attachTextScramble,
  gsap,
  registerGsapPlugins,
  useIsomorphicLayoutEffect,
} from '@/lib/gsap';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);
  const footerRef = useRef<HTMLElement>(null);
  const ghostWatermarkRef = useRef<HTMLDivElement>(null);
  const ghostMouseRef = useRef<HTMLDivElement>(null);
  const headlineStageRef = useRef<HTMLDivElement>(null);
  const dispatchColRef = useRef<HTMLDivElement>(null);
  const copyBtnRef = useRef<HTMLButtonElement>(null);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();

    let detachPointer = () => {};
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const headlineLines = gsap.utils.toArray<HTMLElement>('.footer-headline-line');

        if (headlineLines.length > 0 && footerRef.current) {
          gsap.from(headlineLines, {
            y: 56,
            duration: 0.75,
            ease: 'power4.out',
            stagger: 0.09,
            force3D: true,
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        if (dispatchColRef.current && footerRef.current) {
          gsap.from(dispatchColRef.current, {
            y: 26,
            duration: 0.7,
            ease: 'power3.out',
            delay: 0.1,
            force3D: true,
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 98%',
              once: true,
            },
          });
        }

        if (ghostWatermarkRef.current && footerRef.current) {
          gsap.fromTo(
            ghostWatermarkRef.current,
            { y: -55 },
            {
              y: 55,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 1,
              },
            }
          );
        }

        detachPointer = attachPointerLayers(footerRef.current, [
          { target: headlineStageRef.current, maxX: 12, maxY: 8, duration: 0.7 },
          { target: ghostMouseRef.current, maxX: -24, maxY: -16, duration: 0.85 },
        ]);

        cleanups.push(attachMagnetic(copyBtnRef.current, 0.08));

        const footerLinks = gsap.utils.toArray<HTMLAnchorElement>('.footer-scramble-link');
        for (const linkEl of footerLinks) {
          const textEl = linkEl.querySelector<HTMLElement>('.footer-scramble-text');
          const label = linkEl.dataset.label ?? textEl?.textContent ?? '';
          cleanups.push(attachMagnetic(linkEl, 0.28));
          cleanups.push(attachTextScramble(linkEl, textEl, label));
        }
      });
    }, footerRef);

    return () => {
      detachPointer();
      for (const cleanup of cleanups) cleanup();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below handles sandboxed iframes where Clipboard API is restricted
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    await copyToClipboard(SITE_META.email);
    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2000);
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-label="Contact and footer"
      className="relative bg-[#121212] text-[#F3EFEA] md:min-h-[calc(100dvh-64px)] flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Swiss Architectural Grid & Ghost 04 Watermark */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="hidden md:block absolute top-0 bottom-0 left-[56px] w-px bg-[#F3EFEA]/[0.07]" />
        <div className="hidden md:block absolute top-0 bottom-0 right-[56px] w-px bg-[#F3EFEA]/[0.07]" />
        <div className="hidden lg:block absolute top-0 bottom-0 left-[58%] w-px bg-[#F3EFEA]/[0.06]" />

        <div
          ref={ghostWatermarkRef}
          className="hidden md:block absolute right-10 lg:right-16 top-10 select-none will-change-transform"
        >
          <div
            ref={ghostMouseRef}
            className="font-display ghost-numeral-stroke-light text-[10rem] lg:text-[16rem] leading-[0.84] tabular-nums will-change-transform"
          >
            04
          </div>
        </div>
      </div>

      {/* Main Closing Poster Spread */}
      <div className="relative z-10 flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 flex flex-col justify-between py-8 sm:py-10 md:py-12">
        {/* Top Architectural Status Strip */}
        <div className="border-b border-[#F3EFEA]/15 pb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
              <span className="animate-pulse inline-flex h-2 w-2 bg-[#FF551A]" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F3EFEA]/75 uppercase">
              04 — INITIATE CONVERSATION
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-[10.5px] sm:text-[11px] tracking-[0.16em] text-[#F3EFEA]/55 uppercase tabular-nums">
            <span>{SITE_META.location}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#FF551A]">
              •
            </span>
            <span className="hidden sm:inline">{SITE_META.phone}</span>
          </div>
        </div>

        {/* Center Asymmetric Poster Composition */}
        <div className="my-auto py-8 sm:py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 sm:gap-10 lg:gap-12">
          {/* Left 7 Columns: Monumental Split Solid / Outlined / Accent Display Typography */}
          <div ref={headlineStageRef} className="lg:col-span-7 will-change-transform">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#FF551A] uppercase mb-4">
              OPEN FOR FULL-STACK &amp; AI ENGINEERING
            </p>
            <h2
              aria-label="Let's build something bold"
              className="font-display uppercase text-[clamp(3rem,10vw,5.75rem)] lg:text-[clamp(4rem,6.5vw,6.2rem)] leading-[0.88] tracking-[0.008em]"
            >
              <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                <span className="footer-headline-line block text-[#F3EFEA] will-change-transform">
                  LET&apos;S BUILD
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                <span className="footer-headline-line block hero-outline-stroke-light hover:text-[#F3EFEA] transition-colors duration-300 will-change-transform">
                  SOMETHING
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                <span className="footer-headline-line block text-[#FF551A] will-change-transform">
                  BOLD.
                </span>
              </span>
            </h2>
          </div>

          {/* Right 5 Columns: Flush Hairline Architectural Contact Directory */}
          <div
            ref={dispatchColRef}
            className="lg:col-span-5 border-t border-[#F3EFEA]/25 pt-5 will-change-transform"
          >
            <div className="mb-3">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F3EFEA]/60 uppercase">
                CONTACT
              </span>
            </div>

            <p className="font-sans text-sm leading-[1.6] text-[#F3EFEA]/70 mb-5">
              Interested in collaborating or discussing engineering opportunities? Feel free to reach out.
            </p>

            {/* Full-Width Burnt-Orange Email Copy Action Bar */}
            <button
              ref={copyBtnRef}
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              aria-label={
                copied
                  ? 'Email address copied to clipboard'
                  : `Copy email address ${SITE_META.email}`
              }
              className="group w-full bg-[#FF551A] hover:bg-[#ff6d3b] transition-colors duration-150 px-4 sm:px-5 py-4 flex items-center justify-between gap-3 text-[#F3EFEA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFEA]"
            >
              <span className="font-sans text-sm sm:text-lg font-bold tracking-[-0.01em] truncate">
                {copied ? 'COPIED TO CLIPBOARD' : SITE_META.email}
              </span>
              <span className="inline-flex items-center shrink-0">
                {copied ? (
                  <Check className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                ) : (
                  <Copy
                    className="w-4 h-4 stroke-[2.25] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6"
                    aria-hidden="true"
                  />
                )}
              </span>
            </button>

            {/* Interactive Hairline Action Rows */}
            <div className="mt-4 divide-y divide-[#F3EFEA]/15 border-b border-[#F3EFEA]/15">
              <a
                href={`mailto:${SITE_META.email}`}
                className="group py-3.5 px-1 -mx-1 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F3EFEA]/80 hover:text-[#FF551A] hover:bg-[#F3EFEA]/[0.04] hover:px-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
              >
                <span>Open in mail client</span>
                <ArrowUpRight
                  className="w-4 h-4 stroke-[2] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_META.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-3.5 px-1 -mx-1 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F3EFEA]/80 hover:text-[#FF551A] hover:bg-[#F3EFEA]/[0.04] hover:px-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
              >
                <span>Download Curriculum Vitae</span>
                <ArrowUpRight
                  className="w-4 h-4 stroke-[2] transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Footer Rail */}
        <div className="border-t border-[#F3EFEA]/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center border border-[#F3EFEA]/30 hover:border-[#FF551A] hover:text-[#FF551A] transition-colors px-2.5 py-1 font-display text-sm tracking-[0.06em] text-[#F3EFEA]">
              {SITE_META.brandMark}
            </span>
            <p className="font-mono text-[11px] text-[#F3EFEA]/55 tracking-[0.12em] uppercase tabular-nums">
              {SITE_META.copyright}
            </p>
          </div>

          <nav
            aria-label="Social and resume links"
            className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-label={link.label}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="footer-scramble-link group inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#F3EFEA] hover:text-[#FF551A] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
              >
                <span className="footer-scramble-text">{link.label}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 opacity-60 transition-transform duration-200 ease-out group-hover:rotate-45 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
