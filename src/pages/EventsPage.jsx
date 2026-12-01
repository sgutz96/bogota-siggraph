import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AGENDA_2026 } from '../data/siggraphData';

export default function EventsPage() {
  const { lang, t } = useApp();

  return (
    <>
      <section className="pt-36 pb-16 bg-soft border-b border-line">
        <div className="wrap space-y-4">
          <div className="text-xs text-muted">
            <Link to="/" className="hover:text-accent">{t('Inicio', 'Home')}</Link> /{' '}
            <span>{t('Eventos', 'Events')}</span>
          </div>
          <span className="tag-pill">{t('Conecta con la comunidad', 'Connect with the community')}</span>
          <h1 className="text-5xl sm:text-7xl">{t('Eventos', 'Events')}</h1>
          <p className="text-muted text-lg max-w-2xl">
            {t(
              'Acompáñanos en nuestros encuentros y conecta con la comunidad de animación, efectos especiales y gráficos por computador en Bogotá.',
              'Join our gatherings and connect with the animation, visual effects and computer graphics community in Bogotá.'
            )}
          </p>
        </div>
      </section>

      <section className="section-pad" id="agenda-2026">
        <div className="wrap space-y-10">
          <div className="space-y-3">
            <span className="tag-pill">
              {t(
                'Colombia 5.0 · Corferias · Sábado 9 de mayo de 2026',
                'Colombia 5.0 · Corferias · Saturday, May 9, 2026'
              )}
            </span>
            <h2 className="text-4xl sm:text-6xl">Bogotá ACM SIGGRAPH 2026</h2>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {AGENDA_2026.map((slot, i) => (
              <li
                key={i}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-soft/40 px-4 rounded-2xl transition-colors"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  {slot.img ? (
                    <img
                      src={slot.img}
                      alt=""
                      className="w-14 h-14 rounded-2xl object-cover shrink-0"
                      loading="lazy"
                    />
                  ) : (
                    <span className="w-14 h-14 rounded-2xl bg-soft border border-line flex items-center justify-center font-bold text-accent shrink-0">
                      {slot.initials}
                    </span>
                  )}
                </div>
                <div className="md:col-span-7 space-y-1.5">
                  <small className="text-xs font-bold tracking-wider uppercase text-accent block">
                    {slot.studio}
                  </small>
                  <h3 className="text-xl font-semibold">{slot.title[lang]}</h3>
                  <p className="text-sm text-muted">{slot.desc[lang]}</p>
                </div>
                <div className="md:col-span-3 md:text-right text-sm font-mono text-muted">
                  <strong className="text-ink block">{slot.time}</strong>
                  <span>{slot.room}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-[#12061c] text-white" id="caf">
        <div className="wrap space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <div className="space-y-3">
              <span className="tag-pill text-white/70">
                {t('27 y 28 de febrero de 2026 · UMNG y Maloka', 'February 27–28, 2026 · UMNG and Maloka')}
              </span>
              <h2 className="text-4xl sm:text-6xl">Computer Animation Festival</h2>
            </div>
            <p className="text-white/75">
              {t(
                'Uno de los eventos más prestigiosos del mundo en animación digital y efectos visuales, proyectado gratis en Bogotá junto al capítulo estudiantil SIGGRAPH de la Universidad Militar Nueva Granada.',
                'One of the world’s most prestigious events in digital animation and VFX, screened for free in Bogotá with the Universidad Militar Nueva Granada student SIGGRAPH chapter.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-card bg-[#1b0f27] border border-white/10 space-y-3">
              <b className="text-xs tracking-widest uppercase text-brand-yellow">
                {t('CORTO · ESTADOS UNIDOS', 'SHORT · UNITED STATES')}
              </b>
              <h3 className="text-2xl font-semibold">Forevergreen</h3>
              <p className="text-sm text-white/75">
                {t(
                  'Un osezno huérfano encuentra un hogar en un árbol perenne. Su sistema de texturas dinámicas lleva la calidez del pincel a cada fotograma.',
                  'An orphaned bear cub finds a home in an evergreen tree. Its dynamic texture system carries brushwork warmth into every frame.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-[#1b0f27] border border-white/10 space-y-3">
              <b className="text-xs tracking-widest uppercase text-brand-cyan">
                {t('VISUALIZACIÓN CIENTÍFICA · NASA', 'SCIENTIFIC VISUALISATION · NASA')}
              </b>
              <h3 className="text-2xl font-semibold">Perpetual Ocean 2</h3>
              <p className="text-sm text-white/75">
                {t(
                  'Cientos de millones de partículas recorren las corrientes oceánicas del mundo a partir del modelo ECCO.',
                  'Hundreds of millions of particles travel the world’s ocean currents, driven by the ECCO model.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-[#1b0f27] border border-white/10 space-y-3">
              <b className="text-xs tracking-widest uppercase text-brand-pink">BUCK · AIRBNB</b>
              <h3 className="text-2xl font-semibold">Surrounded</h3>
              <p className="text-sm text-white/75">
                {t(
                  'Un bosque en miniatura e inmersivo que mezcla texturas pintadas a mano con geometría 3D.',
                  'An immersive miniature forest blending hand-painted textures with 3D geometry.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad" id="programas">
        <div className="wrap space-y-12">
          <div className="space-y-3">
            <span className="tag-pill">{t('Participa', 'Take part')}</span>
            <h2 className="text-4xl sm:text-6xl">{t('Más que conferencias.', 'More than talks.')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">01 · PORTAFOLIOS</b>
              <h3 className="text-2xl font-semibold">{t('Revisión de portafolios', 'Portfolio review')}</h3>
              <p className="text-sm text-muted">
                {t(
                  'Artistas, ilustradores, animadores y creativos digitales de todos los niveles reciben retroalimentación directa de expertos de la industria.',
                  'Artists, illustrators, animators and digital creatives of every level get direct feedback from industry experts.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">02 · CHALLENGE</b>
              <h3 className="text-2xl font-semibold">Sketch & Design Challenge</h3>
              <p className="text-sm text-muted">
                {t(
                  'Una convocatoria abierta para mostrar tu trabajo durante el evento, con premiación en el escenario.',
                  'An open call to show your work during the event, with an on-stage award.'
                )}
              </p>
            </article>
            <article className="p-7 rounded-card bg-surface border border-line space-y-3">
              <b className="text-xs font-mono text-accent">03 · RECONOCIMIENTO</b>
              <h3 className="text-2xl font-semibold">{t('Premio Pioneros', 'Pioneers Award')}</h3>
              <p className="text-sm text-muted">
                {t(
                  'Desde 2023 reconocemos a quienes abrieron camino a la animación en Colombia. En 2025 lo recibió Marta Gama.',
                  'Since 2023 we honour those who paved the way for Colombian animation. In 2025 it went to Marta Gama.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
