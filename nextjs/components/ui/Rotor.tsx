'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

/** A looping tile rotor that pauses its animation while it is off screen. */
export default function Rotor({ className = 'rotor', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => flushSync(() => setPaused(!entry.isIntersecting))));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={paused ? `${className} is-paused` : className}>{children}</div>;
}
