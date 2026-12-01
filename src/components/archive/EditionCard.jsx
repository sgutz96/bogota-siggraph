import { useApp } from '../../context/AppContext';

const KIND_LABELS = {
  conf: { es: 'Conferencia anual', en: 'Annual conference' },
  caf: { es: 'Festival · CAF', en: 'Festival · CAF' },
  tour: { es: 'Gira regional', en: 'Regional tour' },
  online: { es: 'Virtual', en: 'Online' },
};

export default function EditionCard({ edition, isOpen, forceOpen, onToggle }) {
  const { lang, t } = useApp();
  const expanded = isOpen || forceOpen;
  const visibleTalks = expanded ? edition.talks : edition.talks.slice(0, 6);

  return (
    <article
      id={edition.id}
      data-year={edition.year}
      className="bg-surface border border-line rounded-card p-6 sm:p-8 space-y-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-soft text-accent">
            {KIND_LABELS[edition.kind]?.[lang]}
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold">{edition.title}</h2>
          <div className="text-xs text-muted">
            {edition.date[lang]} · {edition.venue}
          </div>
        </div>
        <span className="text-4xl font-extrabold text-muted/30 font-mono">{edition.year}</span>
      </header>

      <p className="text-muted text-sm sm:text-base">{edition[lang]}</p>

      {edition.gallery?.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {edition.gallery.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`${edition.title} ${idx + 1}`}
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

      {edition.talks.length > 6 && !forceOpen && (
        <button type="button" onClick={onToggle} className="btn-ghost text-xs py-2.5 px-4">
          {expanded
            ? t('Ver menos', 'Show less')
            : t(`Ver las ${edition.talks.length} sesiones`, `Show all ${edition.talks.length} sessions`)}
        </button>
      )}
    </article>
  );
}
