import { useApp } from '../../context/AppContext';

const PILLARS = [
  {
    num: '01',
    title: { es: 'Misión', en: 'Mission' },
    desc: {
      es: 'Fomentar una comunidad dinámica de profesionales y entusiastas de los gráficos por computador y las técnicas interactivas en Bogotá y Colombia.',
      en: 'To foster a dynamic community of computer graphics and interactive techniques professionals and enthusiasts in Bogotá and Colombia.',
    },
  },
  {
    num: '02',
    title: { es: 'Visión', en: 'Vision' },
    desc: {
      es: 'Ser un espacio donde el talento local se conecte con el mundo, donde las ideas crezcan y los proyectos florezcan.',
      en: 'To be a place where local talent connects with the world, where ideas grow and projects flourish.',
    },
  },
  {
    num: '03',
    title: { es: 'Lo que impulsamos', en: 'What we drive' },
    desc: {
      es: 'La creatividad, la investigación y la colaboración en animación, VFX, realidad virtual y aumentada, y técnicas interactivas.',
      en: 'Creativity, research and collaboration in animation, VFX, virtual and augmented reality, and interactive techniques.',
    },
  },
];

export default function MissionPillarsSection() {
  const { lang, t } = useApp();

  return (
    <section className="section-pad">
      <div className="wrap space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="tag-pill">
              {t('Mucho más que una sección local', 'Much more than a local chapter')}
            </span>
            <h2 className="text-4xl sm:text-5xl">
              {t('Una familia ', 'A ')}
              <span className="grad-text">{t('global.', 'global family.')}</span>
            </h2>
            <p className="text-muted leading-relaxed">
              {t(
                'Bogotá ACM SIGGRAPH es el punto de encuentro en Colombia de la comunidad internacional de ACM SIGGRAPH, la red más grande y reconocida del mundo dedicada a los gráficos por computador, la animación, los efectos visuales, la realidad virtual, los videojuegos y las experiencias interactivas.',
                'Bogotá ACM SIGGRAPH is Colombia’s meeting point for the international ACM SIGGRAPH community, the world’s largest and best-known network devoted to computer graphics, animation, visual effects, virtual reality, games and interactive experiences.'
              )}
            </p>
          </div>
          <img
            src="/assets/chapter.jpg"
            alt="Bogotá ACM SIGGRAPH"
            className="w-full rounded-card object-cover shadow-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((item) => (
            <article key={item.num} className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">{item.num}</b>
              <h3 className="text-2xl font-semibold">{item.title[lang]}</h3>
              <p className="text-sm text-muted">{item.desc[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
