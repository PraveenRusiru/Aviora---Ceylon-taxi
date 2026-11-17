import { useRef, useEffect } from 'react';

const HeroVideo = ({ poster, src }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!video || reducedMotion.matches || navigator.connection?.saveData) return;

    let timer;
    const start = () => {
      timer = window.setTimeout(() => {
        video.src = src;
        video.play().catch(() => { /* Keep the poster when autoplay is unavailable. */ });
      }, 1200);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [src]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        muted
        playsInline
        loop
        poster={poster}
        preload="none"
        aria-hidden="true"
      >
      </video>
      <div className="absolute inset-0 bg-black/10 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-black/50 to-brand-950/80 z-10" />
    </div>
  );
};

export default HeroVideo;