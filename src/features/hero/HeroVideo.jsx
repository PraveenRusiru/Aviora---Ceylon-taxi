import { useRef, useEffect } from 'react';

const HeroVideo = ({ poster, src, mobileSrc }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!video || reducedMotion.matches || navigator.connection?.saveData) return;

    const desktop = window.matchMedia('(min-width: 768px)');
    const playVideo = () => {
      video.src = desktop.matches ? src : mobileSrc;
      video.play().catch(() => { /* Autoplay may be disabled. */ });
    };
    const start = () => {
      playVideo();
      desktop.addEventListener('change', playVideo);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      desktop.removeEventListener('change', playVideo);
      window.removeEventListener('load', start);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [src, mobileSrc]);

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
