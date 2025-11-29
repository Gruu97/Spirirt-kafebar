
import { useState, useEffect, RefObject, useRef } from 'react';

export function useAnimateOnScroll(ref: RefObject<HTMLElement>, threshold: number = 0.1): boolean {
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
          observer.unobserve(entry.target);
        }
      },
      {
        threshold,
      }
    );

    observer.observe(currentRef);

    return () => {
        observer.unobserve(currentRef);
    };
  }, [ref, threshold]);

  return isVisible;
}
