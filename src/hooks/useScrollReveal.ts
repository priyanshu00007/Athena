import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      const revealEls = section.querySelectorAll('.reveal');
      if (revealEls.length) {
        gsap.set(revealEls, { y: 30, opacity: 0 });
        ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(revealEls, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          },
          once: true,
        });
      }
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);
}
