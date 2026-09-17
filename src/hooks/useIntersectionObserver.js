import { useEffect, useRef, useState } from 'react';

export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    ...restOptions
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      const intersecting = entry.isIntersecting;
      setIsIntersecting(intersecting);

      if (intersecting && !hasIntersected) {
        setHasIntersected(true);
      }

      if (triggerOnce && intersecting) {
        observer.unobserve(element);
      }
    }, {
      threshold,
      rootMargin,
      ...restOptions,
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, hasIntersected, ...Object.values(restOptions)]);

  return [elementRef, isIntersecting, hasIntersected];
};

export const useScrollAnimation = (options = {}) => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
    triggerOnce: true,
    ...options,
  });

  return { ref, isVisible: isIntersecting || hasIntersected };
};

export default useIntersectionObserver;