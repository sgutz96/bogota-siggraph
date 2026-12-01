import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function WordGlowSection() {
  const { lang } = useApp();
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const rawText =
    lang === 'es'
      ? 'Somos el capítulo profesional de *ACM SIGGRAPH* en Bogotá: el punto de encuentro en Colombia de quienes crean con *gráficos por computador,* animación, efectos visuales, realidad virtual, videojuegos y *experiencias interactivas.*'
      : 'We are the *ACM SIGGRAPH* professional chapter in Bogotá: Colombia’s meeting point for people who create with *computer graphics,* animation, visual effects, virtual reality, games and *interactive experiences.*';

  const words = [];
  let hl = false;
  rawText
    .split(/\s+/)
    .filter(Boolean)
    .forEach((w) => {
      if (w.startsWith('*')) hl = true;
      words.push({ text: w.replace(/\*/g, ''), highlight: hl });
      if (/\*[,.]?$/.test(w)) hl = false;
    });

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight * 0.5;
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.5 - r.top) / (span || 1)));
      setProgress(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Bogotá ACM SIGGRAPH"
      className="min-h-[135vh] relative bg-soft border-b border-line"
    >
      <div className="sticky top-0 min-h-screen flex items-center justify-center py-20">
        <div className="wrap max-w-4xl text-center space-y-8">
          <img src="/assets/brand/logo.png" alt="" width="56" height="56" className="w-14 h-14 mx-auto" />
          <p className="text-2xl sm:text-4xl md:text-5xl font-medium leading-[1.18] tracking-tight">
            {words.map((w, idx) => {
              const threshold = idx / words.length;
              const active = progress >= threshold;
              return (
                <span
                  key={idx}
                  className={`inline-block mr-[0.28em] transition-all duration-300 ${
                    active
                      ? w.highlight
                        ? 'grad-text opacity-100'
                        : 'text-ink opacity-100'
                      : 'text-muted opacity-25'
                  }`}
                >
                  {w.text}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
