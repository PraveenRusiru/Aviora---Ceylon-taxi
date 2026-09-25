import { useRef, useEffect } from 'react';

const HeroVideo = ({ poster, src }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        video.muted = true;
        video.play();
      });
    }
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        loop
        poster={poster}
        preload="metadata"
        aria-hidden="true"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/10 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-black/50 to-brand-950/80 z-10" />
    </div>
  );
};

export default HeroVideo;