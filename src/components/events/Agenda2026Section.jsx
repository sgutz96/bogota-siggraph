import { useApp } from '../../context/AppContext';
import { AGENDA_2026 } from '../../data/siggraphData';
import SectionHeader from '../shared/SectionHeader';

export default function Agenda2026Section() {
  const { lang, t } = useApp();

  return (
    <section className="section-pad" id="agenda-2026">
      <div className="wrap space-y-10">
        <SectionHeader
          tag={t(
            'Colombia 5.0 · Corferias · Sábado 9 de mayo de 2026',
            'Colombia 5.0 · Corferias · Saturday, May 9, 2026'
          )}
          title="Bogotá ACM SIGGRAPH 2026"
        />

        <ol className="divide-y divide-line border-y border-line">
          {AGENDA_2026.map((slot, i) => (
            <li
              key={i}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-soft/40 px-4 rounded-2xl transition-colors"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                {slot.img ? (
                  <img
                    src={slot.img}
                    alt=""
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <span className="w-14 h-14 rounded-2xl bg-soft border border-line flex items-center justify-center font-bold text-accent shrink-0">
                    {slot.initials}
                  </span>
                )}
              </div>
              <div className="md:col-span-7 space-y-1.5">
                <small className="text-xs font-bold tracking-wider uppercase text-accent block">
                  {slot.studio}
                </small>
                <h3 className="text-xl font-semibold">{slot.title[lang]}</h3>
                <p className="text-sm text-muted">{slot.desc[lang]}</p>
              </div>
              <div className="md:col-span-3 md:text-right text-sm font-mono text-muted">
                <strong className="text-ink block">{slot.time}</strong>
                <span>{slot.room}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
