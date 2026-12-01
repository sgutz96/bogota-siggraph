import { useApp } from '../context/AppContext';
import PageHero from '../components/shared/PageHero';
import Agenda2026Section from '../components/events/Agenda2026Section';
import CafShowcaseSection from '../components/events/CafShowcaseSection';
import ProgramsSection from '../components/events/ProgramsSection';

export default function EventsPage() {
  const { t } = useApp();

  return (
    <>
      <PageHero
        breadcrumb={t('Eventos', 'Events')}
        tag={t('Conecta con la comunidad', 'Connect with the community')}
        title={t('Eventos', 'Events')}
        description={t(
          'Acompáñanos en nuestros encuentros y conecta con la comunidad de animación, efectos especiales y gráficos por computador en Bogotá.',
          'Join our gatherings and connect with the animation, visual effects and computer graphics community in Bogotá.'
        )}
      />
      <Agenda2026Section />
      <CafShowcaseSection />
      <ProgramsSection />
    </>
  );
}
