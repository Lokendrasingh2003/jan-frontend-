import { useEffect, useState } from 'react';

/**
 * Hook for page transition animations
 * Returns mounted state for fade-in effects
 * Starts true to ensure content is visible, then animates
 */
export function usePageTransition() {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
