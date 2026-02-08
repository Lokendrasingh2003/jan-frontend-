import { useEffect, useState } from 'react';

/**
 * Hook for animating number values with smooth transitions
 * @param end - Target number to animate to
 * @param duration - Animation duration in milliseconds (default: 2000)
 * @param start - Starting number (default: 0)
 */
export function useAnimatedNumber(
  end: number,
  duration: number = 2000,
  start: number = 0
): number {
  const [value, setValue] = useState(start);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(easeOutQuart * (end - start) + start));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration, start]);

  return value;
}
