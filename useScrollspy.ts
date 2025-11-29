
import { useState, useEffect, RefObject } from 'react';

export function useScrollspy(
  sectionRefs: RefObject<HTMLElement | null>[],
  options?: IntersectionObserverInit
): string | null {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersectingEntries = entries.filter(entry => entry.isIntersecting);
        if (intersectingEntries.length > 0) {
            // Get the topmost intersecting entry
            intersectingEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            setActiveSection(intersectingEntries[0].target.id);
        }
      },
      options
    );

    sectionRefs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sectionRefs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionRefs]);

  return activeSection;
}
