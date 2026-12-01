import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ARCHIVE_LIST, STUDIOS_LIST, STUDIO_SPEAKERS, talkCount } from '../data/siggraphData';

const KIND_LABELS = {
  conf: { es: 'Conferencia anual', en: 'Annual conference' },
  caf: { es: 'Festival · CAF', en: 'Festival · CAF' },
  tour: { es: 'Gira regional', en: 'Regional tour' },
  online: { es: 'Virtual', en: 'Online' },
};

export default function ArchivePage() {
  const { lang, t } = useApp();
  const [searchParams] = useSearchParams();
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [expandedIds, setExpandedIds] = useState({});
  const [studioTier, setStudioTier] = useState('all');
  const [selectedStudio, setSelectedStudio] = useState('Pixar Animation Studios');

  const norm = (s) =>
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const filteredEditions = useMemo(() => {
    const term = norm(query.trim());
    return ARCHIVE_LIST.filter((ed) => {
      if (kind !== 'all' && ed.kind !== kind) return false;
      if (!term) return true;
      const inHeader = norm([ed.title, ed.venue, ed[lang], ed.date[lang]].join(' ')).includes(term);
      const inTalks = ed.talks.some((tk) =>
        norm(`${tk.t} ${tk.s} ${tk.st} ${tk.r}`).includes(term)
      );
      return inHeader || inTalks;
    });
  }, [kind, query, lang]);

  const filteredStudios = useMemo(
    () => STUDIOS_LIST.filter(([, tier]) => studioTier === 'all' || tier === studioTier),
    [studioTier]
  );

  const toggleExpand = (id) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <section className="pt-36 pb-16 bg-soft border-b border-line">
        <div className="wrap space-y-6">
          <div className="text-xs text-muted">
            <Link to="/" className="hover:text-accent">{t('Inicio', 'Home')}</Link> /{' '}
            <span>{t('Archivo', 'Archive')}</span>
          </div>
          <span className="tag-pill">{t('Eventos pasados', 'Past events')}</span>
          <h1 className="text-5xl sm:text-7xl">
            {t('Diez años de encuentros.', 'Ten years of gatherings.')}
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            {t(
              'Revive los momentos más destacados de nuestros eventos y descubre quién ha pasado por nuestro escenario.',
              'Relive the highlights of our events and discover who has been on our stage.'
            )}
          </p>

          <div className="flex flex-wrap gap-10 pt-4">
            <div>
              <b className="text-3xl font-bold block">{ARCHIVE_LIST.length}</b>
              <span className="text-xs text-muted">{t('Ediciones y actividades', 'Editions & activities')}</span>
            </div>
            <div>
              <b className="text-3xl font-bold block">{talkCount}</b>
              <span className="text-xs text-muted">{t('Charlas y masterclasses', 'Talks & masterclasses')}</span>
            </div>
            <div>
              <b className="text-3xl font-bold block">{STUDIOS_LIST.length}</b>
              <span className="text-xs text-muted">{t('Estudios y organizaciones', 'Studios & organisations')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', es: 'Todo', en: 'All' },
                { id: 'conf', es: 'Conferencia anual', en: 'Annual conference' },
                { id: 'caf', es: 'Festival (CAF)', en: 'Festival (CAF)' },
                { id: 'tour', es: 'Regiones', en: 'Regions' },
                { id: 'online', es: 'Virtual', en: 'Online' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setKind(f.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    kind === f.id
                      ? 'bg-ink text-bg border-ink'
                      : 'bg-surface border-line hover:border-accent'
                  }`}
                >
                  {f[lang]}
                </button>
              ))}
            </div>

            <label className="relative flex items-center w-full md:w-80">
              <Search className="w-4 h-4 text-muted absolute left-4 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pixar, Encanto, Laika…"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface border border-line text-sm focus:outline-none focus:border-accent"
              />
            </label>
          </div>

          <div className="space-y-8">
            {filteredEditions.map((ed) => {
              const isOpen = !!expandedIds[ed.id] || !!query.trim();
              const visibleTalks = isOpen ? ed.talks : ed.talks.slice(0, 6);
              return (
                <article
                  key={ed.id}
                  id={ed.id}
                  data-year={ed.year}
                  className="bg-surface border border-line rounded-card p-6 sm:p-8 space-y-6"
                >
                  <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                    <div className="space-y-1.5">
                      <span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-soft text-accent">
                        {KIND_LABELS[ed.kind]?.[lang]}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-semibold">{ed.title}</h2>
                      <div className="text-xs text-muted">
                        {ed.date[lang]} · {ed.venue}
                      </div>
                    </div>
                    <span className="text-4xl font-extrabold text-muted/30 font-mono">
                      {ed.year}
                    </span>
                  </header>

                  <p className="text-muted text-sm sm:text-base">{ed[lang]}</p>

                  {ed.gallery?.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {ed.gallery.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt={`${ed.title} ${idx + 1}`}
                          className="w-full aspect-video object-cover rounded-xl"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  )}

                  {visibleTalks.length > 0 && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {visibleTalks.map((tk, idx) => (
                        <li
                          key={idx}
                          className="p-4 rounded-2xl bg-bg/70 border border-line/60 flex flex-col justify-between gap-1"
                        >
                          <strong className="text-sm font-semibold text-ink">{tk.t}</strong>
                          <span className="text-xs text-muted">{tk.s}</span>
                          {(tk.st || tk.r) && (
                            <em className="not-italic text-[0.72rem] text-accent font-medium">
                              {[tk.st, tk.r].filter(Boolean).join(' · ')}
                            </em>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {ed.talks.length > 6 && !query.trim() && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(ed.id)}
                      className="btn-ghost text-xs py-2.5 px-4"
                    >
                      {isOpen
                        ? t('Ver menos', 'Show less')
                        : t(`Ver las ${ed.talks.length} sesiones`, `Show all ${ed.talks.length} sessions`)}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-soft border-t border-line" id="estudios">
        <div className="wrap space-y-8">
          <div className="space-y-3">
            <span className="tag-pill">
              {t('Estudios y empresas invitadas', 'Guest studios and companies')}
            </span>
            <h2 className="text-4xl sm:text-6xl">{t('Del mundo a Bogotá.', 'From the world to Bogotá.')}</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', es: 'Todos', en: 'All' },
              { id: 'intl', es: 'Animación y VFX internacional', en: 'International animation & VFX' },
              { id: 'tech', es: 'Tecnología, juegos e investigación', en: 'Tech, games & research' },
              { id: 'col', es: 'Estudios colombianos', en: 'Colombian studios' },
            ].map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setStudioTier(tier.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  studioTier === tier.id
                    ? 'bg-ink text-bg border-ink'
                    : 'bg-surface border-line hover:border-accent'
                }`}
              >
                {tier[lang]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-wrap gap-2.5">
              {filteredStudios.map(([name]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedStudio(name)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                    selectedStudio === name
                      ? 'bg-brand-pink text-white border-brand-pink shadow-md'
                      : 'bg-surface border-line hover:border-accent'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="lg:col-span-5 bg-surface border border-line rounded-card p-6 space-y-4 sticky top-28">
              <h3 className="text-2xl font-bold">{selectedStudio}</h3>
              {STUDIO_SPEAKERS[selectedStudio]?.length ? (
                <ul className="space-y-3 divide-y divide-line">
                  {STUDIO_SPEAKERS[selectedStudio].map((item, idx) => (
                    <li key={idx} className="pt-3 first:pt-0">
                      <div className="flex items-center justify-between text-xs text-accent font-semibold">
                        <span>{item.s}</span>
                        <span>{item.y}</span>
                      </div>
                      <p className="text-sm text-ink mt-0.5">{item.t}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">
                  {t(
                    'Participación registrada en los programas del capítulo.',
                    'Recorded participation in chapter programs.'
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
