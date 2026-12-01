import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SectionHeader from '../shared/SectionHeader';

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

export default function FeaturedEventsSection({ onSelectEvent }) {
  const { lang, t } = useApp();

  return (
    <section className="section-pad" id="eventos">
      <div className="wrap space-y-12">
        <SectionHeader
          tag={t('Nuestros eventos', 'Our events')}
          title={t('Ideas que nos reúnen.', 'Ideas that bring us together.')}
          action={
            <Link to="/eventos" className="btn-ghost">
              {t('Agenda y conferencistas →', 'Agenda and speakers →')}
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(EVENTS_2026).map(([key, ev]) => (
            <article
              key={key}
              onClick={() => onSelectEvent(ev)}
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
  );
}
