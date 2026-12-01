import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-[#12061c] text-[#f5f1f8] pt-24 pb-12 mt-16 overflow-hidden">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <h2 className="text-4xl md:text-6xl font-medium">
            {t('Trae tus ideas.', 'Bring your ideas.')}
            <br />
            <span className="grad-text">{t('Encuentra tu comunidad.', 'Find your community.')}</span>
          </h2>
          <a
            href="https://linktr.ee/bogotasiggraph/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary self-start md:self-auto"
          >
            <span>{t('Conectemos', "Let's connect")}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-14">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/assets/brand/logo.png" alt="" width="44" height="44" className="w-11 h-11" />
              <span className="flex flex-col leading-none">
                <strong className="text-base font-extrabold">BOGOTÁ</strong>
                <small className="text-[0.68rem] tracking-[0.14em] text-white/60 mt-0.5">
                  ACM SIGGRAPH
                </small>
              </span>
            </Link>
            <p className="text-white/70 text-sm max-w-md">
              {t(
                'El punto de encuentro en Colombia de la comunidad internacional de ACM SIGGRAPH: gráficos por computador, animación, efectos visuales, realidad virtual, videojuegos y experiencias interactivas.',
                'Colombia’s meeting point for the international ACM SIGGRAPH community: computer graphics, animation, visual effects, virtual reality, games and interactive experiences.'
              )}
            </p>
            <a
              href="mailto:bogota-chapter@acmsiggraph.org"
              className="inline-block text-brand-cyan hover:underline text-sm font-medium"
            >
              bogota-chapter@acmsiggraph.org
            </a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">
              {t('Explorar', 'Explore')}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/" className="hover:text-white">{t('Inicio', 'Home')}</Link></li>
              <li><Link to="/eventos" className="hover:text-white">{t('Eventos', 'Events')}</Link></li>
              <li><Link to="/archivo" className="hover:text-white">{t('Archivo 2017–2026', 'Archive 2017–2026')}</Link></li>
              <li><Link to="/equipo" className="hover:text-white">{t('Quiénes somos', 'Who we are')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">
              {t('Programas', 'Programs')}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/eventos#programas" className="hover:text-white">{t('Revisión de portafolios', 'Portfolio review')}</Link></li>
              <li><Link to="/eventos#programas" className="hover:text-white">Sketch Challenge</Link></li>
              <li><Link to="/eventos#caf" className="hover:text-white">Computer Animation Festival</Link></li>
              <li><Link to="/archivo?q=Pioneros" className="hover:text-white">{t('Premio Pioneros', 'Pioneers Award')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">
              {t('Comunidad', 'Community')}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><a href="https://www.instagram.com/bogotasiggraph/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram ↗</a></li>
              <li><a href="https://www.linkedin.com/company/bogota-acm-siggraph/" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn ↗</a></li>
              <li><a href="https://www.youtube.com/channel/UCLo0e701G8Hn7CQNut-dUKA" target="_blank" rel="noopener noreferrer" className="hover:text-white">YouTube ↗</a></li>
              <li><a href="https://www.siggraph.org/" target="_blank" rel="noopener noreferrer" className="hover:text-white">ACM SIGGRAPH ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="text-[14vw] font-extrabold leading-none tracking-tighter text-white/[0.04] select-none pointer-events-none text-center">
          SIGGRAPH
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-white/60">
          <span>
            © {new Date().getFullYear()} BOGOTÁ ACM SIGGRAPH ·{' '}
            {t('PROPUESTA CONCEPTUAL', 'CONCEPT PROPOSAL')}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#12061c] transition-colors"
            aria-label={t('Volver arriba', 'Back to top')}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
