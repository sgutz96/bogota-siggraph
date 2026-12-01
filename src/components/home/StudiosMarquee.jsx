import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const ROW_1 = [
  { name: 'Pixar', src: '/assets/ext/Pixar-logo-aacfbc.svg' },
  { name: 'Disney Animation', src: '/assets/ext/Walt-Disney-Animation-Studios-Logo-cb990b.svg' },
  { name: 'DreamWorks', src: '/assets/ext/DreamWorks-Animation-SKG-logo-5565cf.svg' },
  { name: 'Sony Imageworks', src: '/assets/ext/Sony-Pictures-Imageworks-logo-8b7fff.svg' },
  { name: 'Laika', src: '/assets/ext/Laika-logo-ca9874.svg' },
  { name: 'Cartoon Network', src: '/assets/ext/Cartoon-Network-2010-logo-b158c1.svg' },
  { name: 'Netflix', src: '/assets/ext/netflix-2f209a.svg' },
  { name: 'NASA', src: '/assets/ext/nasa-bd7628.svg' },
];

const ROW_2 = [
  { name: 'Blender', src: '/assets/ext/blender-9ac5db.svg' },
  { name: 'Epic Games', src: '/assets/ext/epicgames-5bcd04.svg' },
  { name: 'Unreal Engine', src: '/assets/ext/unrealengine-24e8e4.svg' },
  { name: 'Electronic Arts', src: '/assets/ext/ea-a2ec93.svg' },
  { name: 'Riot Games', src: '/assets/ext/riotgames-669ff9.svg' },
  { name: 'Ubisoft', src: '/assets/ext/ubisoft-8d6ba8.svg' },
  { name: 'Autodesk', src: '/assets/ext/autodesk-76bf06.svg' },
  { name: 'Xbox', src: '/assets/ext/Xbox-logo-282019-29-3d4d72.svg' },
];

function LogoTrack({ items, reverse = false }) {
  return (
    <div className="flex overflow-hidden py-3 select-none">
      <div className={`flex w-max gap-6 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[190px] justify-center"
          >
            <img
              src={item.src}
              alt={item.name}
              className="h-7 w-auto max-w-[110px] object-contain brightness-0 invert opacity-85"
              loading="lazy"
            />
            <span className="text-xs font-medium text-white/70">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StudiosMarquee() {
  const { t } = useApp();

  return (
    <section className="section-pad bg-[#12061c] text-white overflow-hidden" id="estudios">
      <div className="wrap space-y-4 mb-12">
        <span className="tag-pill text-white/70">
          {t('Estudios y producciones de nuestros invitados', 'Studios and productions of our guests')}
        </span>
        <h2 className="text-4xl sm:text-6xl">
          {t('Del mundo ', 'From the world ')}
          <span className="grad-text">{t('a Bogotá.', 'to Bogotá.')}</span>
        </h2>
      </div>

      <div className="space-y-3">
        <LogoTrack items={ROW_1} />
        <LogoTrack items={ROW_2} reverse />
      </div>

      <div className="wrap mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-white/10">
        <p className="text-white/75 max-w-2xl text-sm sm:text-base">
          {t(
            'Artistas de Pixar, Disney, DreamWorks, Weta, Laika, Netflix, NASA, Blender y estudios colombianos han pasado por nuestro escenario, con trabajos para Marvel, HBO, Illumination y más.',
            'Artists from Pixar, Disney, DreamWorks, Weta, Laika, Netflix, NASA, Blender and Colombian studios have been on our stage, with work for Marvel, HBO, Illumination and more.'
          )}
        </p>
        <Link to="/archivo#estudios" className="btn-glass self-start md:self-auto">
          {t('Ver quién vino y de qué habló →', 'See who came and what they talked about →')}
        </Link>
      </div>
    </section>
  );
}
