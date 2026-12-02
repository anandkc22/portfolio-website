/**
 * Pure deterministic helpers for GSAP kinetic ticker modulation and anchor scroll math.
 */

export const TICKER_BASE_SCALE = 1;
export const TICKER_MAX_SCALE = 4.2;
export const TICKER_VELOCITY_DIVISOR = 650;

/**
 * Computes the kinetic marquee playback timeScale from ScrollTrigger scroll velocity (px/s).
 * Returns TICKER_BASE_SCALE when stationary and smoothly scales up to TICKER_MAX_SCALE on rapid scroll.
 */
export function computeTickerTimeScale(
  scrollVelocityPxPerSec: number,
  baseScale: number = TICKER_BASE_SCALE,
  maxScale: number = TICKER_MAX_SCALE
): number {
  if (!Number.isFinite(scrollVelocityPxPerSec)) {
    return baseScale;
  }
  const absVelocity = Math.abs(scrollVelocityPxPerSec);
  const boost = absVelocity / TICKER_VELOCITY_DIVISOR;
  const scaled = baseScale + boost;
  return Math.min(maxScale, Math.max(baseScale, Number(scaled.toFixed(3))));
}

/**
 * Computes the vertical scroll offset for sticky-header-aware anchor navigation.
 */
export function getAnchorScrollOffset(href: string, headerHeight: number): number {
  if (href === '#top') {
    return 0;
  }
  return Math.max(0, Math.round(headerHeight));
}

/**
 * Extracts a safe DOM element ID from an in-page hash anchor (e.g. "#projects" -> "projects").
 */
export function extractHashTargetId(href: string): string | null {
  if (!href.startsWith('#') || href.length <= 1) {
    return null;
  }
  return href.slice(1);
}
