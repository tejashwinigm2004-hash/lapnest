// Plays a video muted and looping, only while it is on screen. No text or controls are added around it.
// Usage: <VideoFrame src="/videos/3-why-hyperlap.mp4" label="short description for screen readers" />
// ratio: '16 / 9' (default) or '9 / 16' for the vertical video.
import { useEffect, useRef } from 'react';

export default function VideoFrame({ src, label, ratio = '16 / 9', className = '' }) {
  const ref = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return <video ref={ref} src={src} muted loop playsInline preload="metadata" controls={reduce} aria-label={label}
    className={`block w-full rounded-3xl border border-sand bg-ink shadow-xl ${className}`} style={{ aspectRatio: ratio }} />;
}