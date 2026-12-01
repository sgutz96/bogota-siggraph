import { useApp } from '../../context/AppContext';
import SectionHeader from '../shared/SectionHeader';

const PROGRAMS = [
  {
    code: '01 · PORTAFOLIOS',
    title: { es: 'Revisión de portafolios', en: 'Portfolio review' },
    desc: {
      es: 'Artistas, ilustradores, animadores y creativos digitales de todos los niveles reciben retroalimentación directa de expertos de la industria.',
      en: 'Artists, illustrators, animators and digital creatives of every level get direct feedback from industry experts.',
    },
  },
  {
    code: '02 · CHALLENGE',
    title: { es: 'Sketch & Design Challenge', en: 'Sketch & Design Challenge' },
    desc: {
      es: 'Una convocatoria abierta para mostrar tu trabajo durante el evento, con premiación en el escenario.',
      en: 'An open call to show your work during the event, with an on-stage award.',
    },
  },
  {
    code: '03 · RECONOCIMIENTO',
    title: { es: 'Premio Pioneros', en: 'Pioneers Award' },
    desc: {
      es: 'Desde 2023 reconocemos a quienes abrieron camino a la animación en Colombia. En 2025 lo recibió Marta Gama.',
      en: 'Since 2023 we honour those who paved the way for Colombian animation. In 2025 it went to Marta Gama.',
    },
  },
];

export default function ProgramsSection() {
  const { lang, t } = useApp();

  return (
    <section className="section-pad" id="programas">
      <div className="wrap space-y-12">
        <SectionHeader
          tag={t('Participa', 'Take part')}
          title={t('Más que conferencias.', 'More than talks.')}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((prog) => (
            <article key={prog.code} className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">{prog.code}</b>
              <h3 className="text-2xl font-semibold">{prog.title[lang]}</h3>
              <p className="text-sm text-muted">{prog.desc[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
