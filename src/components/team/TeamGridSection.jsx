import { useApp } from '../../context/AppContext';
import { TEAM_MEMBERS, getInitials } from '../../data/siggraphData';
import SectionHeader from '../shared/SectionHeader';

export default function TeamGridSection() {
  const { lang, t } = useApp();

  return (
    <div className="space-y-10">
      <SectionHeader
        tag={t('Voluntarios', 'Volunteers')}
        title={t('Nuestro equipo.', 'Our team.')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TEAM_MEMBERS.map((m) => (
          <article
            key={m.name}
            className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-line"
          >
            {m.img ? (
              <img
                src={m.img}
                alt={m.name}
                className="w-16 h-16 rounded-2xl object-cover shrink-0 bg-soft"
                loading="lazy"
              />
            ) : (
              <span className="w-16 h-16 rounded-2xl bg-soft text-accent font-bold flex items-center justify-center shrink-0">
                {getInitials(m.name)}
              </span>
            )}
            <div className="min-w-0">
              <strong className="block font-semibold truncate">{m.name}</strong>
              <small className="block text-xs text-muted">{m.role[lang]}</small>
              <span className="inline-block text-[0.68rem] font-medium text-accent mt-1">
                {m.area[lang]}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
