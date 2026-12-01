import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function PageHero({ breadcrumb, tag, title, description, children }) {
  const { t } = useApp();

  return (
    <section className="pt-36 pb-16 bg-soft border-b border-line">
      <div className="wrap space-y-5">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link to="/" className="hover:text-accent transition-colors">
            {t('Inicio', 'Home')}
          </Link>{' '}
          / <span>{breadcrumb}</span>
        </nav>

        {tag && <span className="tag-pill">{tag}</span>}
        <h1 className="text-5xl sm:text-7xl">{title}</h1>
        {description && <p className="text-muted text-lg max-w-2xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}
