import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './index';

const Carousel = ({ 
  children, 
  className = '', 
  showArrows = true,
  showDots = true,
  autoPlay = false,
  autoPlayInterval = 5000,
  itemsPerView = 1,
  gap = 'gap-6'
}) => {
  const items = Array.isArray(children) ? children : [children];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const totalItems = items.length;

  const getItemsPerView = () => {
    if (typeof itemsPerView === 'number') return itemsPerView;
    if (typeof itemsPerView === 'object') {
      if (viewportWidth >= 1024 && itemsPerView.lg) return itemsPerView.lg;
      if (viewportWidth >= 768 && itemsPerView.md) return itemsPerView.md;
      return itemsPerView.base || 1;
    }
    return 1;
  };

  const currentItemsPerView = getItemsPerView();
  const maxIndex = totalItems - 1;

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goToSlide = useCallback((index) => {
    if (isAnimating) return;
    const clampedIndex = Math.max(0, Math.min(index, maxIndex));
    if (clampedIndex !== currentIndex) {
      setIsAnimating(true);
      setCurrentIndex(clampedIndex);
      setTimeout(() => setIsAnimating(false), 500);
    }
  }, [currentIndex, maxIndex, isAnimating]);

  const goNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, currentIndex, maxIndex, goToSlide]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  const slideWidth = `calc((100% - ${currentItemsPerView - 1} * 1.5rem) / ${currentItemsPerView})`;
  const translateX = `-${currentIndex * (100 / currentItemsPerView)}%`;

  const goToCard = (cardIndex) => {
    const targetIndex = Math.min(cardIndex, maxIndex);
    goToSlide(targetIndex);
  };

  return (
    <div 
      className={`relative ${className}`}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Services carousel"
    >
      <div className="overflow-hidden">
        <motion.div
          className={`flex ${gap} transition-transform duration-500 ease-out`}
          style={{
            transform: `translateX(${translateX})`,
            width: `${totalItems * (100 / currentItemsPerView)}%`,
          }}
          animate={{ opacity: 1 }}
        >
          {items.map((item, index) => (
            <div
              key={item.key || index}
              className="flex-shrink-0"
              style={{ width: slideWidth }}
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {showArrows && totalItems > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 lg:translate-x-0 z-10 bg-white/90 hover:bg-white shadow-lg border-brand-200 hover:border-gold-300"
            onClick={goPrev}
            disabled={currentIndex === 0 || isAnimating}
            aria-label="Previous service"
            aria-disabled={currentIndex === 0 || isAnimating}
          >
            <ChevronLeft className="h-5 w-5 text-brand-600" aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 lg:translate-x-0 z-10 bg-white/90 hover:bg-white shadow-lg border-brand-200 hover:border-gold-300"
            onClick={goNext}
            disabled={currentIndex >= maxIndex || isAnimating}
            aria-label="Next service"
            aria-disabled={currentIndex >= maxIndex || isAnimating}
          >
            <ChevronRight className="h-5 w-5 text-brand-600" aria-hidden="true" />
          </Button>
        </>
      )}

      {showDots && totalItems > 1 && (
        <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Service slides">
          {Array.from({ length: totalItems }, (_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === currentIndex}
              aria-label={`Go to service ${i + 1}`}
              onClick={() => goToCard(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'bg-gold-500 w-6' : 'bg-brand-200 hover:bg-brand-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;