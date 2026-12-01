import { useApp } from '../context/AppContext';
import PageHero from '../components/shared/PageHero';
import MissionPillarsSection from '../components/team/MissionPillarsSection';
import TeamGridSection from '../components/team/TeamGridSection';
import AlumniSection from '../components/team/AlumniSection';

export default function TeamPage() {
  const { t } = useApp();

  return (
    <>
      <PageHero
        breadcrumb={t('Quiénes somos', 'Who we are')}
        tag={t('Organización ACM SIGGRAPH', 'ACM SIGGRAPH organization')}
        title={t('Quiénes somos', 'Who we are')}
        description={t(
          'Conoce Bogotá ACM SIGGRAPH, nuestra misión y el equipo de voluntarios que está detrás de nuestra comunidad.',
          'Meet Bogotá ACM SIGGRAPH, our mission and the volunteer team behind our community.'
        )}
      />
      <MissionPillarsSection />
      <section className="section-pad pt-0">
        <div className="wrap">
          <TeamGridSection />
          <AlumniSection />
        </div>
      </section>
    </>
  );
}
