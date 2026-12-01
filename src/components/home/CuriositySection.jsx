import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PERSONAS, talkCount, STUDIOS_LIST } from '../../data/siggraphData';

const PROFILE_KEYS = [
  { id: 'student', num: '01', es: 'Estudiante', en: 'Student' },
  { id: 'artist', num: '02', es: 'Artista', en: 'Artist' },
  { id: 'research', num: '03', es: 'Investigación', en: 'Research' },
  { id: 'pro', num: '04', es: 'Profesional', en: 'Professional' },
  { id: 'studio', num: '05', es: 'Estudio o empresa', en: 'Studio or company' },
];

export default function CuriositySection() {
  const { lang, t } = useApp();
  const [selected, setSelected] = useState('student');
  const current = PERSONAS[selected][lang];

  return (
    <section className="section-pad" id="nosotros">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="tag-pill">{t('Organización ACM SIGGRAPH', 'ACM SIGGRAPH organization')}</span>
          <h2 className="text-4xl sm:text-6xl">
            {t('Tu curiosidad tiene ', 'Your curiosity ')}
            <span className="grad-text">{t('un lugar aquí.', 'belongs here.')}</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl">
            {t(
              'Bogotá ACM SIGGRAPH es mucho más que una sección local: es el punto de encuentro en Colombia de la comunidad internacional de ACM SIGGRAPH, la red más grande y reconocida del mundo dedicada a los gráficos por computador.',
              'Bogotá ACM SIGGRAPH is much more than a local chapter: it is Colombia’s meeting point for the international ACM SIGGRAPH community, the world’s largest network devoted to computer graphics.'
            )}
          </p>

          <p className="font-semibold text-ink pt-2">
            {t(
              '¿Quién eres? Elige y te mostramos por dónde empezar:',
              'Who are you? Pick one and we’ll show you where to start:'
            )}
          </p>

          <div className="flex flex-wrap gap-2.5" role="group">
            {PROFILE_KEYS.map((p) => {
              const active = selected === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition-all ${
                    active
                      ? 'bg-ink text-bg border-ink shadow-md'
                      : 'bg-surface border-line hover:border-accent'
                  }`}
                >
                  <span className="text-xs opacity-60 font-mono">{p.num}</span>
                  <span>{p[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-line">
            <div>
              <b className="text-3xl font-bold block">2010</b>
              <span className="text-xs text-muted">{t('primer festival en Colombia', 'first festival in Colombia')}</span>
            </div>
            <div>
              <b className="text-3xl font-bold block">11</b>
              <span className="text-xs text-muted">{t('ediciones (2017–2026)', 'editions (2017–2026)')}</span>
            </div>
            <div>
              <b className="text-3xl font-bold block">{talkCount}+</b>
              <span className="text-xs text-muted">{t('charlas y masterclasses', 'talks & masterclasses')}</span>
            </div>
            <div>
              <b className="text-3xl font-bold block">{STUDIOS_LIST.length}</b>
              <span className="text-xs text-muted">{t('estudios invitados', 'guest studios')}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex flex-col items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center mb-6">
            <div className="absolute inset-0 rounded-full border border-dashed border-accent/40 animate-spin-slow" />
            <img
              src="/assets/orb.webp"
              alt="Bogotá ACM SIGGRAPH"
              className="w-64 h-64 object-contain relative z-10 drop-shadow-2xl"
              loading="lazy"
            />
          </div>

          <div className="w-full bg-surface border border-line rounded-card p-6 shadow-lg space-y-3">
            <h3 className="text-xl font-semibold">{current.title}</h3>
            <p className="text-sm text-muted">{current.desc}</p>
            <Link
              to={current.link}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline pt-1"
            >
              <span>{current.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
