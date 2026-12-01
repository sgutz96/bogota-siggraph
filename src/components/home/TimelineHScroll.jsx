import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ARCHIVE_LIST } from '../../data/siggraphData';

export default function TimelineHScroll() {
  const { lang, t } = useApp();
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);
  const [progress, setProgress] = useState(0);

  const years = [...new Set(ARCHIVE_LIST.map((e) => e.year))].sort((a, b) => a - b);

  useEffect(() => {
    const update = () => {
      const hs = wrapperRef.current;
      const track = trackRef.current;
      if (!hs || !track) return;

      if (window.innerWidth <= 820) {
        hs.style.height = '';
        setTranslateX(0);
        return;
      }

      const dist = Math.max(0, track.scrollWidth - window.innerWidth + 120);
      hs.style.height = `${dist + window.innerHeight}px`;

      const r = hs.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / (dist || 1)));
      setProgress(p);
      setTranslateX(-p * dist);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [lang]);

  return (
    <section ref={wrapperRef} className="relative bg-bg border-y border-line" aria-labelledby="tl-title">
      <div className="md:sticky md:top-0 md:min-h-screen flex flex-col justify-center py-16 overflow-hidden">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="tag-pill">{t('Línea de tiempo', 'Timeline')}</span>
            <h2 id="tl-title" className="text-4xl sm:text-6xl">
              {t('Diez años de encuentros.', 'Ten years of gatherings.')}
            </h2>
          </div>
          <Link to="/archivo" className="btn-ghost">
            {t('Archivo completo →', 'Full archive →')}
          </Link>
        </div>

        <div
          ref={trackRef}
          style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
          className="flex gap-6 px-[clamp(16px,5vw,72px)] overflow-x-auto md:overflow-visible transition-transform duration-75 ease-out"
        >
          {years.map((y) => {
            const eds = ARCHIVE_LIST.filter((e) => e.year === y);
            const main = eds.find((e) => e.kind === 'conf') || eds[0];
            const img = eds.map((e) => e.gallery?.[0]).find(Boolean);
            const names = eds
              .flatMap((e) => e.talks)
              .filter((tk) => tk.st)
              .slice(0, 3)
              .map((tk) => tk.s.split(' · ')[0])
              .join(' · ');
            const totalSessions = eds.reduce((acc, e) => acc + e.talks.length, 0);

            return (
              <Link
                key={y}
                to={`/archivo#y${y}`}
                className="w-[310px] sm:w-[360px] shrink-0 bg-surface border border-line rounded-[22px] overflow-hidden hover:border-accent transition-colors group"
              >
                <div className="aspect-[16/10] bg-soft relative overflow-hidden flex items-end p-5">
                  {img && (
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <b className="relative z-10 text-4xl font-extrabold text-white font-mono">{y}</b>
                </div>
                <div className="p-6 space-y-2">
                  <small className="text-[0.72rem] font-bold tracking-wider uppercase text-accent block">
                    {main.date[lang]} · {totalSessions} {t('SESIONES', 'SESSIONS')}
                  </small>
                  <h3 className="text-xl font-semibold">{main.title}</h3>
                  <p className="text-xs text-muted line-clamp-2">{names}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="wrap mt-8 hidden md:block">
          <div className="h-1 w-full bg-line rounded-full overflow-hidden">
            <div
              className="h-full bg-siggraph-grad transition-all duration-75"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
