import { useEffect, useState } from 'react';

/**
 * Determines whether to mount lightweight desktop WebGL 3D scenes.
 * Automatically returns false on:
 * - Mobile / narrow viewports (<= 1024px)
 * - prefers-reduced-motion: reduce
 * - Devices where WebGL context creation fails
 */
export function useWebGLSupport(minWidth = 1025): boolean {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.innerWidth < minWidth) return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      try {
        const canvas = document.createElement('canvas');
        const gl =
          canvas.getContext('webgl2', { antialias: false }) ||
          canvas.getContext('webgl', { antialias: false });
        return Boolean(gl);
      } catch {
        return false;
      }
    };

    const update = () => setSupported(check());
    update();

    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqWidth = window.matchMedia(`(min-width: ${minWidth}px)`);
    mqMotion.addEventListener('change', update);
    mqWidth.addEventListener('change', update);
    return () => {
      mqMotion.removeEventListener('change', update);
      mqWidth.removeEventListener('change', update);
    };
  }, [minWidth]);

  return supported;
}
