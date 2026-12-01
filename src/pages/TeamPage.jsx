import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TEAM_MEMBERS, ALUMNI, getInitials } from '../data/siggraphData';

export default function TeamPage() {
  const { lang, t } = useApp();

  return (
    <>
      <section className="pt-36 pb-16 bg-soft border-b border-line">
        <div className="wrap space-y-4">
          <div className="text-xs text-muted">
            <Link to="/" className="hover:text-accent">{t('Inicio', 'Home')}</Link> /{' '}
            <span>{t('Quiénes somos', 'Who we are')}</span>
          </div>
          <span className="tag-pill">{t('Organización ACM SIGGRAPH', 'ACM SIGGRAPH organization')}</span>
          <h1 className="text-5xl sm:text-7xl">{t('Quiénes somos', 'Who we are')}</h1>
          <p className="text-muted text-lg max-w-2xl">
            {t(
              'Conoce Bogotá ACM SIGGRAPH, nuestra misión y el equipo de voluntarios que está detrás de nuestra comunidad.',
              'Meet Bogotá ACM SIGGRAPH, our mission and the volunteer team behind our community.'
            )}
          </p>
        </div>
      </section>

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
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">01</b>
              <h3 className="text-2xl font-semibold">{t('Misión', 'Mission')}</h3>
              <p className="text-sm text-muted">
                {t(
                  'Fomentar una comunidad dinámica de profesionales y entusiastas de los gráficos por computador y las técnicas interactivas en Bogotá y Colombia.',
                  'To foster a dynamic community of computer graphics and interactive techniques professionals and enthusiasts in Bogotá and Colombia.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">02</b>
              <h3 className="text-2xl font-semibold">{t('Visión', 'Vision')}</h3>
              <p className="text-sm text-muted">
                {t(
                  'Ser un espacio donde el talento local se conecte con el mundo, donde las ideas crezcan y los proyectos florezcan.',
                  'To be a place where local talent connects with the world, where ideas grow and projects flourish.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">03</b>
              <h3 className="text-2xl font-semibold">{t('Lo que impulsamos', 'What we drive')}</h3>
              <p className="text-sm text-muted">
                {t(
                  'La creatividad, la investigación y la colaboración en animación, VFX, realidad virtual y aumentada, y técnicas interactivas.',
                  'Creativity, research and collaboration in animation, VFX, virtual and augmented reality, and interactive techniques.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="wrap space-y-10">
          <div className="space-y-3">
            <span className="tag-pill">{t('Voluntarios', 'Volunteers')}</span>
            <h2 className="text-4xl sm:text-6xl">{t('Nuestro equipo.', 'Our team.')}</h2>
          </div>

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
        </div>
      </section>
    </>
  );
}
