import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function EventModal({ event, onClose }) {
  const { lang, t } = useApp();
  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface border border-line rounded-card max-w-xl w-full overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-brand-pink transition-colors"
          aria-label={t('Cerrar', 'Close')}
        >
          <X className="w-5 h-5" />
        </button>
        <img src={event.img} alt="" className="w-full aspect-video object-cover" />
        <div className="p-7 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-accent">
            {event.date[lang]} · {event.venue}
          </div>
          <h3 className="text-2xl font-bold">{event.title}</h3>
          <p className="text-muted text-sm leading-relaxed">{event.desc[lang]}</p>
          <Link to="/eventos" onClick={onClose} className="btn-primary">
            <span>{t('Ver agenda completa', 'See full agenda')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
