import { useRef } from 'react';

// Wraps a section and gives it an animated background. Put your section's content inside it.
//   <AnimatedBackdrop className="bg-soft py-16" image="/about-bg.jpg"> ...your content... </AnimatedBackdrop>
// Layers (back to front):
//   1. optional photo (image prop) that zooms and drifts very slowly, softened by a warm wash so the text stays readable
//   2. three blurred orange glows that float around
//   3. a dot grid that lights up in orange around the cursor (or the finger on touch screens)
// Uses --color-brand (sage) / --color-gold (amber) from your theme, with fallbacks. Respects "reduce motion".
const CSS = `
.hl-bd{--mx:-999px;--my:-999px}
.hl-img{position:absolute;inset:-5%;z-index:-4;background-size:cover;background-position:center;animation:hl-kb 30s ease-in-out infinite alternate}
.hl-wash{position:absolute;inset:0;z-index:-3;background:linear-gradient(180deg,rgba(244,236,223,.93),rgba(244,236,223,.8))}
.hl-blob{position:absolute;z-index:-2;border-radius:9999px;filter:blur(70px);will-change:transform}
.hl-b1{width:420px;height:420px;left:-90px;top:-70px;background:var(--color-brand,#5F7355);opacity:.28;animation:hl-d1 18s ease-in-out infinite alternate}
.hl-b2{width:480px;height:480px;right:-130px;bottom:-150px;background:#4E6045;opacity:.22;animation:hl-d2 22s ease-in-out infinite alternate}
.hl-b3{width:340px;height:340px;left:45%;top:18%;background:var(--color-gold,#F2A33A);opacity:.38;animation:hl-d3 26s ease-in-out infinite alternate}
.hl-grid{position:absolute;inset:0;z-index:-1;pointer-events:none;background-size:28px 28px;
  background-image:radial-gradient(circle,rgba(95,115,85,.20) 1.4px,transparent 1.6px)}
.hl-lit{background-image:radial-gradient(circle,rgba(242,163,58,.95) 1.8px,transparent 2px);
  -webkit-mask-image:radial-gradient(230px circle at var(--mx) var(--my),#000,transparent);
  mask-image:radial-gradient(230px circle at var(--mx) var(--my),#000,transparent)}
@keyframes hl-kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.12) translate(-2%,-1.5%)}}
@keyframes hl-d1{to{transform:translate(170px,100px) scale(1.2)}}
@keyframes hl-d2{to{transform:translate(-190px,-90px) scale(1.15)}}
@keyframes hl-d3{to{transform:translate(-130px,130px) scale(.85)}}
@media (prefers-reduced-motion:reduce){.hl-img,.hl-blob{animation:none}}
`;

export default function AnimatedBackdrop({ image, className = '', children }) {
  const ref = useRef(null);
  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onLeave = () => { ref.current.style.setProperty('--mx', '-999px'); ref.current.style.setProperty('--my', '-999px'); };

  return <section ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`hl-bd relative isolate overflow-hidden ${className}`}>
    <style>{CSS}</style>
    {image && <><div aria-hidden="true" className="hl-img" style={{ backgroundImage: `url(${image})` }} /><div aria-hidden="true" className="hl-wash" /></>}
    <div aria-hidden="true" className="hl-blob hl-b1" />
    <div aria-hidden="true" className="hl-blob hl-b2" />
    <div aria-hidden="true" className="hl-blob hl-b3" />
    <div aria-hidden="true" className="hl-grid" />
    <div aria-hidden="true" className="hl-grid hl-lit" />
    <div className="relative">{children}</div>
  </section>;
}