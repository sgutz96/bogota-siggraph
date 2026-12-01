import { useState } from 'react';
import { Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { VIDEOS_LIST } from '../../data/siggraphData';
import SectionHeader from '../shared/SectionHeader';

export default function VideosSection() {
  const { lang, t } = useApp();
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <section className="section-pad">
      <div className="wrap space-y-10">
        <SectionHeader
          tag={t('Desde nuestro canal', 'From our channel')}
          title={t('Mira, aprende, crea.', 'Watch, learn, create.')}
          action={
            <a
              href="https://www.youtube.com/channel/UCLo0e701G8Hn7CQNut-dUKA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {t('Ver canal de YouTube ↗', 'Open YouTube channel ↗')}
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIDEOS_LIST.map((vid) => (
            <div key={vid.id} className="bg-surface border border-line rounded-card overflow-hidden">
              {playingVideo === vid.id ? (
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${vid.id}?autoplay=1`}
                    title={vid[lang]}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingVideo(vid.id)}
                  className="relative aspect-video w-full group overflow-hidden block text-left"
                >
                  <img
                    src={vid.thumb}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-brand-pink text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>
              )}
              <div className="p-5 flex items-start justify-between gap-4">
                <p className="font-medium text-ink text-sm">{vid[lang]}</p>
                <span className="text-xs font-mono text-muted shrink-0">{vid.y}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
