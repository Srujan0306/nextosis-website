import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Maps vertical scroll progress through a desktop pinned runway (>= 1025px)
 * directly to an active tab/step index `0 .. count - 1`.
 * Automatically disables pinning on tablet/mobile for natural touch scrolling.
 */
export function useScrollPinIndex(count: number, navOffset = 84) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1025px)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!mqDesktop.matches) return;
      const el = runwayRef.current;
      if (!el || count <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight + navOffset, 1);
      const traveled = navOffset - rect.top;
      const progress = Math.min(Math.max(traveled / scrollable, 0), 0.9999);
      const next = Math.floor(progress * count);
      setActiveIdx((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count, navOffset]);

  const jumpToIdx = useCallback(
    (idx: number) => {
      setActiveIdx(idx);
      const el = runwayRef.current;
      if (!el || !window.matchMedia('(min-width: 1025px)').matches) return;
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      const scrollable = Math.max(el.offsetHeight - window.innerHeight + navOffset, 1);
      const targetY = top + (idx / Math.max(count, 1)) * scrollable + 8;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [count, navOffset],
  );

  return { runwayRef, activeIdx, setActiveIdx, jumpToIdx };
}
