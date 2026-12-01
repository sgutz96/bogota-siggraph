const TOPICS = [
  { label: 'Animación', color: 'text-brand-pink' },
  { label: 'VFX', color: 'text-brand-orange' },
  { label: 'Computación gráfica', color: 'text-brand-cyan' },
  { label: 'Realidad virtual', color: 'text-brand-pink' },
  { label: 'Arte generativo', color: 'text-brand-yellow' },
  { label: 'Videojuegos', color: 'text-brand-pink' },
];

export default function TopicMarquee() {
  return (
    <div className="py-5 border-y border-line bg-soft overflow-hidden select-none" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-8 text-lg font-medium tracking-tight">
        {[1, 2].map((loop) => (
          <span key={loop} className="flex items-center gap-8">
            {TOPICS.map((item) => (
              <span key={`${loop}-${item.label}`} className="inline-flex items-center gap-8">
                <span>{item.label}</span>
                <span className={item.color}>✳</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
