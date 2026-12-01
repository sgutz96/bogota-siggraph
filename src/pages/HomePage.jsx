import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VOICES_LIST, VIDEOS_LIST, getInitials } from '../data/siggraphData';
import HeroParallax from '../components/home/HeroParallax';
import WordGlowSection from '../components/home/WordGlowSection';
import CuriositySection from '../components/home/CuriositySection';
import StudiosMarquee from '../components/home/StudiosMarquee';
import TimelineHScroll from '../components/home/TimelineHScroll';

const EVENTS_2026 = {
  bogota: {
    title: 'Bogotá ACM SIGGRAPH 2026',
    date: { es: '9 MAYO 2026', en: 'MAY 9, 2026' },
    venue: 'COLOMBIA 5.0 · CORFERIAS',
    img: '/assets/event.jpg',
    desc: {
      es: 'Pixar, Sony Pictures Imageworks, JackoBot Studio y la Universidad de los Andes en nuestro gran evento anual en Corferias.',
      en: 'Pixar, Sony Pictures Imageworks, JackoBot Studio and Universidad de los Andes at our flagship annual event at Corferias.',
    },
  },
  caf: {
    title: 'CAF Maloka 2026',
    date: { es: '27–28 FEB 2026', en: 'FEB 27–28, 2026' },
    venue: 'UMNG · MALOKA',
    img: '/assets/caf.jpg',
    desc: {
      es: 'El Festival de Animación por Computador de SIGGRAPH, uno de los más prestigiosos del mundo, proyectado gratis en Bogotá.',
      en: 'SIGGRAPH’s Computer Animation Festival, one of the world’s most prestigious, screened for free in Bogotá.',
    },
  },
};

export default function HomePage() {
  const { lang, t } = useApp();
  const [activeModal, setActiveModal] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <>
      <HeroParallax />
      <WordGlowSection />
      <CuriositySection />

      <div className="py-5 border-y border-line bg-soft overflow-hidden select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-8 text-lg font-medium tracking-tight">
          {[1, 2].map((loop) => (
            <span key={loop} className="flex items-center gap-8">
              <span>Animación</span> <span className="text-brand-pink">✳</span>
              <span>VFX</span> <span className="text-brand-orange">✳</span>
              <span>Computación gráfica</span> <span className="text-brand-cyan">✳</span>
              <span>Realidad virtual</span> <span className="text-brand-pink">✳</span>
              <span>Arte generativo</span> <span className="text-brand-yellow">✳</span>
              <span>Videojuegos</span> <span className="text-brand-pink">✳</span>
            </span>
          ))}
        </div>
      </div>

      <section className="section-pad" id="eventos">
        <div className="wrap space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="tag-pill">{t('Nuestros eventos', 'Our events')}</span>
              <h2 className="text-4xl sm:text-6xl">{t('Ideas que nos reúnen.', 'Ideas that bring us together.')}</h2>
            </div>
            <Link to="/eventos" className="btn-ghost">
              {t('Agenda y conferencistas →', 'Agenda and speakers →')}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(EVENTS_2026).map(([key, ev]) => (
              <article
                key={key}
                onClick={() => setActiveModal(ev)}
                className="group cursor-pointer bg-surface border border-line rounded-card overflow-hidden hover:border-accent transition-all hover:-translate-y-1 shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={ev.img}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-yellow text-[#1b1400]">
                      {ev.date[lang]}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#12061c]/80 text-white backdrop-blur-md">
                      {ev.venue}
                    </span>
                  </div>
                </div>
                <div className="p-7 space-y-4">
                  <h3 className="text-2xl font-semibold">{ev.title}</h3>
                  <p className="text-muted text-sm">{ev.desc[lang]}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    {t('Descubre el encuentro', 'Discover the gathering')} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="wrap space-y-10">
          <div className="space-y-3">
            <span className="tag-pill">{t('Conferencistas recientes', 'Recent speakers')}</span>
            <h2 className="text-4xl sm:text-6xl">{t('Voces que inspiran.', 'Voices that inspire.')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VOICES_LIST.slice(0, 8).map((v) => (
              <article
                key={v.n}
                className="bg-surface border border-line rounded-card overflow-hidden flex flex-col"
              >
                <div className="aspect-square bg-soft relative flex items-center justify-center overflow-hidden">
                  {v.img ? (
                    <img src={v.img} alt={v.n} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <span className="text-3xl font-bold text-accent">{getInitials(v.n)}</span>
                  )}
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#12061c]/80 text-white">
                    {v.y}
                  </span>
                </div>
                <div className="p-5 space-y-1.5 flex-1">
                  <strong className="block text-lg font-semibold">{v.n}</strong>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-accent">
                    {v.st}
                  </span>
                  <p className="text-sm text-muted pt-1">{v[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StudiosMarquee />
      <TimelineHScroll />

      <section className="section-pad">
        <div className="wrap space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="tag-pill">{t('Desde nuestro canal', 'From our channel')}</span>
              <h2 className="text-4xl sm:text-6xl">{t('Mira, aprende, crea.', 'Watch, learn, create.')}</h2>
            </div>
            <a
              href="https://www.youtube.com/channel/UCLo0e701G8Hn7CQNut-dUKA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {t('Ver canal de YouTube ↗', 'Open YouTube channel ↗')}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VIDEOS_LIST.map((vid) => (
              <div key={vid.id} className="bg-surface border border-line rounded-card overflow-hidden">
                {playingVideo === vid.id ? (
                  <div className="aspect-video">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${vid.id}?autoplay=1`}
                      title={vid[lang]}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(vid.id)}
                    className="relative aspect-video w-full group overflow-hidden block text-left"
                  >
                    <img
                      src={vid.thumb}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-brand-pink text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>
                )}
                <div className="p-5 flex items-start justify-between gap-4">
                  <p className="font-medium text-ink text-sm">{vid[lang]}</p>
                  <span className="text-xs font-mono text-muted shrink-0">{vid.y}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pb-12">
        <div className="bg-[#12061c] text-white rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="aspect-[4/3] lg:aspect-auto">
            <img
              src="/assets/chapter.jpg"
              alt="Bogotá ACM SIGGRAPH"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-8 sm:p-14 flex flex-col justify-center space-y-6">
            <span className="tag-pill text-white/70">{t('Misión', 'Mission')}</span>
            <h2 className="text-3xl sm:text-5xl">
              {t('El futuro se imagina ', 'We imagine the future ')}
              <span className="grad-text">{t('juntos.', 'together.')}</span>
            </h2>
            <p className="text-white/80 leading-relaxed">
              {t(
                'Fomentamos una comunidad dinámica de profesionales y entusiastas de los gráficos por computador y las técnicas interactivas en Bogotá y Colombia, promoviendo el intercambio de conocimiento, el desarrollo profesional y el networking.',
                'We foster a dynamic community of computer graphics and interactive techniques professionals and enthusiasts in Bogotá and Colombia, promoting knowledge sharing, professional development and networking.'
              )}
            </p>
            <div>
              <Link to="/equipo" className="btn-light">
                <span>{t('Conoce al equipo', 'Meet the team')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-surface border border-line rounded-card max-w-xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-brand-pink"
              aria-label={t('Cerrar', 'Close')}
            >
              <X className="w-5 h-5" />
            </button>
            <img src={activeModal.img} alt="" className="w-full aspect-video object-cover" />
            <div className="p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-accent">
                {activeModal.date[lang]} · {activeModal.venue}
              </div>
              <h3 className="text-2xl font-bold">{activeModal.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{activeModal.desc[lang]}</p>
              <Link to="/eventos" onClick={() => setActiveModal(null)} className="btn-primary">
                <span>{t('Ver agenda completa', 'See full agenda')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
