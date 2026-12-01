import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

export default function HeroParallax() {
  const { t } = useApp();
  const heroRef = useRef(null);
  const dustRef = useRef(null);
  const fxRef = useRef(null);
  const particleCanvasRef = useRef(null);

  useEffect(() => {
    const px = heroRef.current;
    const dust = dustRef.current;
    const fx = fxRef.current;
    const pCanvas = particleCanvasRef.current;
    if (!px || !dust || !fx || !pCanvas) return;

    const dx = dust.getContext('2d');
    const fc = fx.getContext('2d');
    const pc = pCanvas.getContext('2d', { willReadFrequently: true });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DPR = () => Math.min(window.devicePixelRatio || 1, 1.6);

    const bannerImg = new Image();
    bannerImg.src = '/assets/art.jpg';
    let particles = [];
    let PW = 0, PH = 0;

    const buildParticles = () => {
      const r = px.getBoundingClientRect();
      const d = DPR();
      PW = Math.max(1, Math.floor(r.width));
      PH = Math.max(1, Math.floor(r.height));
      pCanvas.width = Math.floor(PW * d);
      pCanvas.height = Math.floor(PH * d);
      pc.setTransform(d, 0, 0, d, 0, 0);

      if (!bannerImg.complete || !bannerImg.naturalWidth) return;
      const cols = PW < 700 ? 48 : 86;
      const rows = Math.max(28, Math.round((cols * PH) / PW));
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const ox = off.getContext('2d', { willReadFrequently: true });

      const imgAspect = bannerImg.naturalWidth / bannerImg.naturalHeight;
      const boxAspect = PW / PH;
      let sx = 0, sy = 0, sw = bannerImg.naturalWidth, sh = bannerImg.naturalHeight;
      if (imgAspect > boxAspect) {
        sw = bannerImg.naturalHeight * boxAspect;
        sx = (bannerImg.naturalWidth - sw) * 0.5;
      } else {
        sh = bannerImg.naturalWidth / boxAspect;
        sy = (bannerImg.naturalHeight - sh) * 0.42;
      }

      ox.drawImage(bannerImg, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = ox.getImageData(0, 0, cols, rows).data;
      const cw = PW / cols;
      const ch = PH / rows;
      const next = [];

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = (j * cols + i) * 4;
          if (data[k + 3] < 30) continue;
          const ang = Math.random() * TAU;
          const spd = 65 + Math.random() * 220;
          next.push({
            x: (i + 0.5) * cw,
            y: (j + 0.5) * ch,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 85 - Math.random() * 110,
            sz: Math.max(2.5, Math.min(cw, ch) * 0.95),
            col: `rgb(${data[k]},${data[k + 1]},${data[k + 2]})`,
            delay: Math.random() * 0.36,
          });
        }
      }
      particles = next;
    };

    bannerImg.onload = buildParticles;
    buildParticles();

    let tx = 0, ty = 0, mx = 0, my = 0, DW = 0, DH = 0, motes = [], raf = 0;
    const COLORS = ['255,209,0', '230,0,126', '120,230,255', '255,255,255'];
    const moving = [...px.querySelectorAll('[data-d]')].map((el) => ({
      el,
      d: parseFloat(el.dataset.d || '0'),
      s: parseFloat(el.dataset.s || '0'),
      sx: parseFloat(el.dataset.sx || '0'),
    }));

    const sizeDust = () => {
      const r = dust.getBoundingClientRect();
      const d = DPR();
      DW = r.width;
      DH = r.height;
      dust.width = DW * d;
      dust.height = DH * d;
      dx.setTransform(d, 0, 0, d, 0, 0);
      motes = Array.from({ length: DW < 700 ? 40 : 80 }, () => ({
        x: Math.random() * DW,
        y: Math.random() * DH,
        r: 0.6 + Math.random() * 2.2,
        v: 8 + Math.random() * 22,
        p: Math.random() * TAU,
        c: COLORS[Math.floor(Math.random() * 4)],
      }));
    };

    const drawParticleDissolve = () => {
      const h = px.offsetHeight || window.innerHeight;
      const p = reduceMotion ? 0 : clamp(window.scrollY / (h * 0.7), 0, 1);

      const stage = px.querySelector('.px-stage');
      if (stage) {
        stage.style.opacity = String(Math.max(0, 1 - p * 1.3));
      }

      pc.clearRect(0, 0, PW, PH);
      if (p <= 0.01 || !particles.length) return;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const lp = clamp((p - pt.delay) / (1 - pt.delay), 0, 1);
        if (lp <= 0) continue;
        const ease = lp * lp;
        const x = pt.x + pt.vx * ease;
        const y = pt.y + pt.vy * ease + 125 * ease * ease;
        const alpha = Math.max(0, 1 - lp * 1.1);
        const size = pt.sz * Math.max(0.25, 1 - lp * 0.6);

        pc.globalAlpha = alpha;
        pc.fillStyle = pt.col;
        pc.fillRect(x - size * 0.5, y - size * 0.5, size, size);
      }
      pc.globalAlpha = 1;
    };

    const frame = (t) => {
      raf = 0;
      mx = lerp(mx, tx, 0.06);
      my = lerp(my, ty, 0.06);
      const sy = reduceMotion ? 0 : Math.min(window.scrollY, px.offsetHeight);

      for (const L of moving) {
        const x = mx * L.d * -34 + L.sx * sy;
        const y = my * L.d * -22 + L.s * sy;
        L.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      }

      dx.clearRect(0, 0, DW, DH);
      for (const m of motes) {
        if (!reduceMotion) {
          m.y -= m.v / 60;
          m.x += Math.sin(t / 1400 + m.p) * 0.25;
          if (m.y < -10) {
            m.y = DH + 10;
            m.x = Math.random() * DW;
          }
        }
        const a = 0.35 + 0.35 * Math.sin(t / 700 + m.p);
        const g = dx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
        g.addColorStop(0, `rgba(${m.c},${a})`);
        g.addColorStop(1, `rgba(${m.c},0)`);
        dx.fillStyle = g;
        dx.beginPath();
        dx.arc(m.x, m.y, m.r * 4, 0, TAU);
        dx.fill();
      }

      drawParticleDissolve();
      if (!reduceMotion) raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (e) => {
      if (reduceMotion || e.pointerType === 'touch') return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      sizeDust();
      buildParticles();
    };

    sizeDust();
    raf = requestAnimationFrame(frame);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#12061c] text-white pt-24 pb-16"
      aria-labelledby="hero-title"
    >
      <div className="px-stage absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img data-d=".25" data-s=".45" src="/assets/layers/bg.webp" alt="" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <canvas ref={dustRef} data-d=".5" data-s=".3" className="absolute inset-0 w-full h-full" />
        <img data-d=".55" data-s=".2" src="/assets/layers/chars/girl.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img data-d=".65" data-s=".16" src="/assets/layers/chars/vr.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img data-d="1.05" data-s=".05" data-sx="-.18" src="/assets/layers/chars/birds.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img data-d="1" data-s=".07" data-sx=".18" src="/assets/layers/chars/fox.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img data-d=".85" data-s=".1" src="/assets/layers/chars/kid.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img data-d="1.4" data-s="-.2" src="/assets/layers/fore.webp" alt="" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12061c]/85 via-[#12061c]/45 to-transparent" />
      </div>

      <canvas ref={particleCanvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full z-[1]" />
      <canvas ref={fxRef} aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full z-[2]" />

      <div className="wrap relative z-10">
        <div className="max-w-2xl space-y-6">
          <img src="/assets/brand/logo.png" alt="" width="120" height="120" className="w-24 h-24 sm:w-28 sm:h-28 object-contain" />
          <span className="tag-pill text-white/80">
            {t('Capítulo profesional de ACM SIGGRAPH · Colombia', 'ACM SIGGRAPH professional chapter · Colombia')}
          </span>
          <h1 id="hero-title" className="text-5xl sm:text-7xl font-medium">
            <span>Bogotá</span>
            <br />
            <span className="grad-text">ACM SIGGRAPH</span>
          </h1>
          <p className="text-lg text-white/85 max-w-xl leading-relaxed">
            {t(
              'Conectando a la comunidad de computación gráfica e interactiva en Bogotá: animación, efectos visuales, realidad virtual, videojuegos y experiencias interactivas.',
              'Connecting the computer graphics and interactive techniques community in Bogotá: animation, visual effects, virtual reality, games and interactive experiences.'
            )}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#eventos" className="btn-light">
              <span>{t('Ver eventos 2026', 'See 2026 events')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/archivo" className="btn-glass">
              {t('Explorar 10 años de archivo', 'Explore 10 years of archive')}
            </Link>
          </div>
        </div>
      </div>

      <a
        href="https://www.instagram.com/labu_art/"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-5 right-6 z-10 text-xs text-white/70 hover:text-white transition-colors"
      >
        {t(
          'Imagen oficial ACM SIGGRAPH 2025 · Laura Bonilla (@labu_art) ↗',
          'Official ACM SIGGRAPH 2025 artwork · Laura Bonilla (@labu_art) ↗'
        )}
      </a>
    </section>
  );
}
