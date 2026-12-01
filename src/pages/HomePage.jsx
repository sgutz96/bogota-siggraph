import { useState } from 'react';
import HeroParallax from '../components/home/HeroParallax';
import WordGlowSection from '../components/home/WordGlowSection';
import CuriositySection from '../components/home/CuriositySection';
import TopicMarquee from '../components/shared/TopicMarquee';
import FeaturedEventsSection from '../components/home/FeaturedEventsSection';
import RecentVoicesSection from '../components/home/RecentVoicesSection';
import StudiosMarquee from '../components/home/StudiosMarquee';
import TimelineHScroll from '../components/home/TimelineHScroll';
import VideosSection from '../components/home/VideosSection';
import MissionBanner from '../components/home/MissionBanner';
import EventModal from '../components/shared/EventModal';

export default function HomePage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <>
      <HeroParallax />
      <WordGlowSection />
      <CuriositySection />
      <TopicMarquee />
      <FeaturedEventsSection onSelectEvent={setSelectedEvent} />
      <RecentVoicesSection />
      <StudiosMarquee />
      <TimelineHScroll />
      <VideosSection />
      <MissionBanner />
      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </>
  );
}
