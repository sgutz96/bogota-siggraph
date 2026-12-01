export default function SectionHeader({ tag, title, highlight, action, className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <div className="space-y-3">
        {tag && <span className="tag-pill">{tag}</span>}
        <h2 className="text-4xl sm:text-6xl">
          {title}
          {highlight && (
            <>
              {' '}
              <span className="grad-text">{highlight}</span>
            </>
          )}
        </h2>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
