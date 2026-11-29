'use client';

import { useEffect, useState } from 'react';

interface UseCounterOptions {
  end: number;
  duration?: number;
  start?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  separator?: string;
}

export function useCounter({
  end,
  duration = 2000,
  start = 0,
  suffix = '',
  prefix = '',
  decimals = 0,
  separator = ',',
}: UseCounterOptions) {
  const [count, setCount] = useState(start);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const startTime = Date.now();
    const range = end - start;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out)
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = start + range * easedProgress;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isActive, end, start, duration]);

  const formattedCount = count.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: true,
  });

  return {
    count: `${prefix}${formattedCount}${suffix}`,
    rawCount: count,
    start: () => setIsActive(true),
    reset: () => {
      setCount(start);
      setIsActive(false);
    },
  };
}

export function useCounters(
  counters: Array<{ end: number; suffix?: string; prefix?: string; duration?: number }>
) {
  return counters.map((counter) => useCounter(counter));
}