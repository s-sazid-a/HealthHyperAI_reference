import { useEffect, useState, useRef, RefObject } from 'react';

interface ParallaxOptions {
  speed?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
}

export const useParallax = <T extends HTMLElement>(
  options: ParallaxOptions = {}
): [RefObject<T>, { x: number; y: number }] => {
  const {
    speed = 0.05,
    direction = 'vertical',
    reverse = false,
  } = options;

  const ref = useRef<T>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref]);

  useEffect(() => {
    if (!isVisible) return;

    const handleScroll = () => {
      if (!ref.current) return;
      
      const element = ref.current;
      const rect = element.getBoundingClientRect();
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate how far the element is from the top of the viewport
      const elementMiddle = rect.top + rect.height / 2;
      const distanceFromCenter = elementMiddle - windowHeight / 2;
      
      // Determine scroll position relative to the element
      const scrollPosition = scrollY + distanceFromCenter;
      
      let x = 0;
      let y = 0;
      
      if (direction === 'vertical') {
        y = scrollPosition * speed * (reverse ? -1 : 1);
      } else {
        x = scrollPosition * speed * (reverse ? -1 : 1);
      }
      
      setPosition({ x, y });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize on mount

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed, direction, reverse, isVisible]);

  return [ref, position];
};

export default useParallax;
