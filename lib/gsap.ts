'use client';

import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

let pluginsRegistered = false;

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
