
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import studiosData from '../../data/studios.json';

function LogoTrack({ items, reverse = false }) {
  return (
    <div className="flex overflow-hidden py-3 select-none">
      <div
        className={`flex w-max gap-6 ${
          reverse ? 'animate-marquee-rev' : 'animate-marquee'
        }`}
      >
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex items-center justify-center px-6 py-4 rounded-2xl  min-w-[190px]"
          >
            <img
              src={item.src}
              alt={item.name}
              className="h-10 w-auto max-w-[200px] object-contain brightness-0 invert opacity-85"
              loading="lazy"
              draggable="false"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StudiosMarquee() {
  const { t } = useApp();

  return (
    <section
      className="section-pad bg-[#12061c] text-white overflow-hidden"
      id="estudios"
    >
      <div className="wrap space-y-4 mb-12">
       
        <h2 className="text-4xl sm:text-6xl">
          {t('Del mundo ', 'From the world ')}
          <span className="grad-text">
            {t('a Bogotá.', 'to Bogotá.')}
          </span>
        </h2>
      </div>

      <div className="space-y-3">
        {studiosData.rows.map((row, index) => (
          <LogoTrack
            key={index}
            items={row}
            reverse={index % 2 !== 0}
          />
        ))}
      </div>

      <div className="wrap mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-white/10">
        <p className="text-white/75 max-w-2xl text-sm sm:text-base">
          {t(
            'Artistas de Pixar, Disney, DreamWorks, Weta, Laika, Netflix, NASA, Blender y estudios colombianos han pasado por nuestro escenario, con trabajos para Marvel, HBO, Illumination y más.',
            'Artists from Pixar, Disney, DreamWorks, Weta, Laika, Netflix, NASA, Blender and Colombian studios have been on our stage, with work for Marvel, HBO, Illumination and more.'
          )}
        </p>

        <Link
          to="/archivo#estudios"
          className="btn-glass self-start md:self-auto"
        >
          {t(
            'Ver quién vino y de qué habló →',
            'See who came and what they talked about →'
          )}
        </Link>
      </div>
    </section>
  );
}
