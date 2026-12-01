import { useApp } from '../../context/AppContext';
import { ALUMNI, getInitials } from '../../data/siggraphData';

export default function AlumniSection() {
  const { lang, t } = useApp();

  return (
    <div className="pt-14 space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-semibold">
          {t('Quienes hicieron capítulo', 'Those who shaped our chapter')}
        </h2>
        <p className="text-muted text-sm max-w-2xl">
          {t(
            'Reconocemos a quienes, en etapas anteriores, dedicaron su tiempo al capítulo (2021–2024).',
            'We honour the people who gave their time to the chapter in earlier years (2021–2024).'
          )}
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ALUMNI.map((al) => (
          <li
            key={al.name}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-soft/60 border border-line"
          >
            <span className="w-11 h-11 rounded-full bg-surface border border-line text-xs font-bold flex items-center justify-center shrink-0">
              {getInitials(al.name)}
            </span>
            <div className="min-w-0">
              <strong className="block text-sm font-semibold truncate">{al.name}</strong>
              <small className="block text-xs text-muted truncate">{al.role[lang]}</small>
              <b className="text-[0.68rem] font-mono text-accent">{al.years}</b>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
