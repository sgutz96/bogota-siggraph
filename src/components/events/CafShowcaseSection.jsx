import { useApp } from '../../context/AppContext';

const CAF_FILMS = [
  {
    badgeClass: 'text-brand-yellow',
    tag: { es: 'CORTO · ESTADOS UNIDOS', en: 'SHORT · UNITED STATES' },
    title: 'Forevergreen',
    desc: {
      es: 'Un osezno huérfano encuentra un hogar en un árbol perenne. Su sistema de texturas dinámicas lleva la calidez del pincel a cada fotograma.',
      en: 'An orphaned bear cub finds a home in an evergreen tree. Its dynamic texture system carries brushwork warmth into every frame.',
    },
  },
  {
    badgeClass: 'text-brand-cyan',
    tag: { es: 'VISUALIZACIÓN CIENTÍFICA · NASA', en: 'SCIENTIFIC VISUALISATION · NASA' },
    title: 'Perpetual Ocean 2',
    desc: {
      es: 'Cientos de millones de partículas recorren las corrientes oceánicas del mundo a partir del modelo ECCO.',
      en: 'Hundreds of millions of particles travel the world’s ocean currents, driven by the ECCO model.',
    },
  },
  {
    badgeClass: 'text-brand-pink',
    tag: { es: 'BUCK · AIRBNB', en: 'BUCK · AIRBNB' },
    title: 'Surrounded',
    desc: {
      es: 'Un bosque en miniatura e inmersivo que mezcla texturas pintadas a mano con geometría 3D.',
      en: 'An immersive miniature forest blending hand-painted textures with 3D geometry.',
    },
  },
];

export default function CafShowcaseSection() {
  const { lang, t } = useApp();

  return (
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
          {CAF_FILMS.map((film) => (
            <article key={film.title} className="p-7 rounded-card bg-[#1b0f27] border border-white/10 space-y-3">
              <b className={`text-xs tracking-widest uppercase ${film.badgeClass}`}>{film.tag[lang]}</b>
              <h3 className="text-2xl font-semibold">{film.title}</h3>
              <p className="text-sm text-white/75">{film.desc[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
