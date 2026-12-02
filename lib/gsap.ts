'use client';

import { useEffect, useLayoutEffect } from 'react';
import type Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

let pluginsRegistered = false;
let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function pauseSmoothScroll(): void {
  activeLenis?.stop();
}

export function resumeSmoothScroll(): void {
  activeLenis?.start();
}

export function registerGsapPlugins(): void {
  if (typeof window === 'undefined' || pluginsRegistered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  pluginsRegistered = true;

  // Refresh ScrollTrigger measurements once fonts and page assets settle
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface PointerLayerConfig {
  target: HTMLElement | null;
  maxX: number;
  maxY: number;
  duration?: number;
}

/**
 * Attaches smooth GPU-accelerated pointer parallax to one or more elements inside a container.
 * Automatically skips when reduced motion is preferred or on coarse (touch) pointers.
 */
export function attachPointerLayers(
  container: HTMLElement | null,
  layers: PointerLayerConfig[]
): () => void {
  if (typeof window === 'undefined' || !container) {
    return () => {};
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) {
    return () => {};
  }

  const active = layers
    .filter((item): item is PointerLayerConfig & { target: HTMLElement } => Boolean(item.target))
    .map((item) => ({
      maxX: item.maxX,
      maxY: item.maxY,
      setX: gsap.quickTo(item.target, 'x', {
        duration: item.duration ?? 0.65,
        ease: 'power3.out',
        force3D: true,
      }),
      setY: gsap.quickTo(item.target, 'y', {
        duration: item.duration ?? 0.65,
        ease: 'power3.out',
        force3D: true,
      }),
    }));

  if (active.length === 0) {
    return () => {};
  }

  const handleMove = (event: MouseEvent) => {
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    for (const layer of active) {
      layer.setX(normX * layer.maxX);
      layer.setY(normY * layer.maxY);
    }
  };

  const handleLeave = () => {
    for (const layer of active) {
      layer.setX(0);
      layer.setY(0);
    }
  };

  container.addEventListener('mousemove', handleMove, { passive: true });
  container.addEventListener('mouseleave', handleLeave, { passive: true });

  return () => {
    container.removeEventListener('mousemove', handleMove);
    container.removeEventListener('mouseleave', handleLeave);
  };
}

/**
 * Attaches magnetic pointer pull with elastic settle on leave.
 */
export function attachMagnetic(
  el: HTMLElement | null,
  strength: number = 0.28
): () => void {
  if (typeof window === 'undefined' || !el) {
    return () => {};
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) {
    return () => {};
  }

  const setX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out', force3D: true });
  const setY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out', force3D: true });

  const handleMove = (event: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setX(dx * strength);
    setY(dy * strength);
  };

  const handleLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
      force3D: true,
      overwrite: 'auto',
    });
  };

  el.addEventListener('mousemove', handleMove, { passive: true });
  el.addEventListener('mouseleave', handleLeave, { passive: true });

  return () => {
    el.removeEventListener('mousemove', handleMove);
    el.removeEventListener('mouseleave', handleLeave);
  };
}

/**
 * Attaches smooth 3D perspective tilt and/or CSS cursor spotlight coordinates (--spot-x, --spot-y).
 */
export function attachTiltSpotlight(
  triggerEl: HTMLElement | null,
  tiltEl: HTMLElement | null,
  options?: { maxTilt?: number; spotlightTarget?: HTMLElement | null }
): () => void {
  if (typeof window === 'undefined' || !triggerEl || !tiltEl) {
    return () => {};
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) {
    return () => {};
  }

  const maxTilt = options?.maxTilt ?? 3.5;
  const useTilt = maxTilt > 0;
  const spotEl = options?.spotlightTarget ?? tiltEl;

  if (useTilt) {
    gsap.set(tiltEl, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
  }

  const setRotateX = useTilt
    ? gsap.quickTo(tiltEl, 'rotationX', {
        duration: 0.45,
        ease: 'power3.out',
        force3D: true,
      })
    : null;
  const setRotateY = useTilt
    ? gsap.quickTo(tiltEl, 'rotationY', {
        duration: 0.45,
        ease: 'power3.out',
        force3D: true,
      })
    : null;

  const handleMove = (event: MouseEvent) => {
    const rect = triggerEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    if (setRotateX && setRotateY) {
      const rotY = (px - 0.5) * 2 * maxTilt;
      const rotX = (0.5 - py) * 2 * maxTilt;
      setRotateX(rotX);
      setRotateY(rotY);
    }

    spotEl.style.setProperty('--spot-x', `${(px * 100).toFixed(2)}%`);
    spotEl.style.setProperty('--spot-y', `${(py * 100).toFixed(2)}%`);
  };

  const handleLeave = () => {
    if (setRotateX && setRotateY) {
      setRotateX(0);
      setRotateY(0);
    }
  };

  triggerEl.addEventListener('mousemove', handleMove, { passive: true });
  triggerEl.addEventListener('mouseleave', handleLeave, { passive: true });

  return () => {
    triggerEl.removeEventListener('mousemove', handleMove);
    triggerEl.removeEventListener('mouseleave', handleLeave);
  };
}

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/•';

/**
 * Attaches a crisp monospace character-scramble hover micro-interaction without layout shift.
 */
export function attachTextScramble(
  triggerEl: HTMLElement | null,
  textEl: HTMLElement | null,
  finalText: string
): () => void {
  if (typeof window === 'undefined' || !triggerEl || !textEl) {
    return () => {};
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) {
    return () => {};
  }

  let frameId: number | null = null;

  const stop = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }
    textEl.textContent = finalText;
  };

  const handleEnter = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
    }

    const totalFrames = 12;
    let frame = 0;

    const tick = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * finalText.length);

      let next = '';
      for (let i = 0; i < finalText.length; i += 1) {
        const ch = finalText[i];
        if (ch === ' ' || i < resolvedCount) {
          next += ch;
        } else {
          next += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
        }
      }

      textEl.textContent = next;

      if (frame < totalFrames) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        textEl.textContent = finalText;
        frameId = null;
      }
    };

    frameId = window.requestAnimationFrame(tick);
  };

  triggerEl.addEventListener('mouseenter', handleEnter, { passive: true });
  triggerEl.addEventListener('mouseleave', stop, { passive: true });

  return () => {
    stop();
    triggerEl.removeEventListener('mouseenter', handleEnter);
    triggerEl.removeEventListener('mouseleave', stop);
  };
}

/**
 * Counts a numeric DOM element smoothly from 0 to target value on scroll entry.
 */
export function animateCounter(
  el: HTMLElement | null,
  target: number,
  options?: { decimals?: number; duration?: number; trigger?: HTMLElement | null }
): gsap.core.Tween | null {
  if (!el) return null;

  const decimals = options?.decimals ?? 0;
  const duration = options?.duration ?? 1.25;
  const state = { value: 0 };

  return gsap.to(state, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = state.value.toFixed(decimals);
    },
    scrollTrigger: options?.trigger
      ? {
          trigger: options.trigger,
          start: 'top 95%',
          once: true,
        }
      : undefined,
  });
}

export { gsap, ScrollTrigger, ScrollToPlugin };
