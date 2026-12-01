
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MissionBanner() {
  const { t } = useApp();

  return (
    <section className="wrap pb-12">
      <div className="bg-[#12061c] text-white rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* Video YouTube */}
        <div className="aspect-[4/3] lg:aspect-auto relative overflow-hidden">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/TsdWxZL-3uA?autoplay=1&mute=1&loop=1&playlist=TsdWxZL-3uA&controls=1&rel=0"
            //title="Bogotá ACM SIGGRAPH"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {/* Contenido */}
        <div className="p-8 sm:p-14 flex flex-col justify-center space-y-6">

          <h2 className="text-3xl sm:text-5xl">
            {t('El futuro se imagina ', 'We imagine the future ')}
            <span className="grad-text">
              {t('juntos.', 'together.')}
            </span>
          </h2>

          <p className="text-white/80 leading-relaxed">
            {t(
              'Fomentamos una comunidad dinámica de profesionales y entusiastas de los gráficos por computador y las técnicas interactivas en Bogotá y Colombia, promoviendo el intercambio de conocimiento, el desarrollo profesional y el networking.',
              'We foster a dynamic community of computer graphics and interactive techniques professionals and enthusiasts in Bogotá and Colombia, promoting knowledge sharing, professional development and networking.'
            )}
          </p>

          <div>
            <Link to="/equipo" className="btn-light">
              <span>{t('Conoce al equipo', 'Meet the team')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
