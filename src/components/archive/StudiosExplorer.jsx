import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { STUDIOS_LIST, STUDIO_SPEAKERS } from '../../data/siggraphData';
import SectionHeader from '../shared/SectionHeader';

const TIERS = [
  { id: 'all', es: 'Todos', en: 'All' },
  { id: 'intl', es: 'Animación y VFX internacional', en: 'International animation & VFX' },
  { id: 'tech', es: 'Tecnología, juegos e investigación', en: 'Tech, games & research' },
  { id: 'col', es: 'Estudios colombianos', en: 'Colombian studios' },
];

export default function StudiosExplorer() {
  const { lang, t } = useApp();
  const [studioTier, setStudioTier] = useState('all');
  const [selectedStudio, setSelectedStudio] = useState('Pixar Animation Studios');

  const filteredStudios = useMemo(
    () => STUDIOS_LIST.filter(([, tier]) => studioTier === 'all' || tier === studioTier),
    [studioTier]
  );

  return (
    <section className="section-pad bg-soft border-t border-line" id="estudios">
      <div className="wrap space-y-8">
        <SectionHeader
          tag={t('Estudios y empresas invitadas', 'Guest studios and companies')}
          title={t('Del mundo a Bogotá.', 'From the world to Bogotá.')}
        />

        <div className="flex flex-wrap gap-2">
          {TIERS.map((tier) => (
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
  );
}
