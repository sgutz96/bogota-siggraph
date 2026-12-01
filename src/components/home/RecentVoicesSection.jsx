
import { useApp } from '../../context/AppContext';
import { VOICES_LIST, getInitials } from '../../data/siggraphData';
import SectionHeader from '../shared/SectionHeader';

import '../../styles/Home.css';

export default function RecentVoicesSection() {
  const { lang, t } = useApp();

  const voices = VOICES_LIST.slice(0, 8);
  const carouselVoices = [...voices, ...voices];

  return (
    <section className="section-pad pt-0">
      <div className="wrap space-y-10">

        <SectionHeader
          tag={t('Conferencistas recientes', 'Recent speakers')}
          title={t('Voces que inspiran.', 'Voices that inspire.')}
        />

        {/* Carrusel */}
        <div className="relative overflow-hidden group w-full">

          <div className="voices-track flex gap-4 w-max">

            {carouselVoices.map((v, index) => (
              <article
                key={`${v.n}-${index}`}
                className="voice-card bg-surface border border-line rounded-card overflow-hidden flex flex-col shrink-0"
              >

                {/* Imagen */}
                <div className="voice-image relative bg-soft overflow-hidden">

                  {v.img ? (
                    <img
                      src={v.img}
                      alt={v.n}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-accent">
                      {getInitials(v.n)}
                    </span>
                  )}

                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold bg-[#12061c]/80 text-white">
                    {v.y}
                  </span>

                </div>

                {/* Información */}
                <div className="p-3 space-y-1 flex-1 overflow-hidden">

                  <strong className="block text-sm font-semibold truncate">
                    {v.n}
                  </strong>

                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-accent truncate">
                    {v.st}
                  </span>

                  <p className="text-xs text-muted pt-1 line-clamp-2">
                    {v[lang]}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
