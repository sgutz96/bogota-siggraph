import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ARCHIVE_LIST, STUDIOS_LIST, talkCount } from '../data/siggraphData';
import PageHero from '../components/shared/PageHero';
import ArchiveFilters from '../components/archive/ArchiveFilters';
import EditionCard from '../components/archive/EditionCard';
import StudiosExplorer from '../components/archive/StudiosExplorer';

export default function ArchivePage() {
  const { lang, t } = useApp();
  const [searchParams] = useSearchParams();
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [expandedIds, setExpandedIds] = useState({});

  const norm = (s) =>
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const filteredEditions = useMemo(() => {
    const term = norm(query.trim());
    return ARCHIVE_LIST.filter((ed) => {
      if (kind !== 'all' && ed.kind !== kind) return false;
      if (!term) return true;
      const inHeader = norm([ed.title, ed.venue, ed[lang], ed.date[lang]].join(' ')).includes(term);
      const inTalks = ed.talks.some((tk) =>
        norm(`${tk.t} ${tk.s} ${tk.st} ${tk.r}`).includes(term)
      );
      return inHeader || inTalks;
    });
  }, [kind, query, lang]);

  const toggleExpand = (id) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <PageHero
        breadcrumb={t('Archivo', 'Archive')}
        tag={t('Eventos pasados', 'Past events')}
        title={t('Diez años de encuentros.', 'Ten years of gatherings.')}
        description={t(
          'Revive los momentos más destacados de nuestros eventos y descubre quién ha pasado por nuestro escenario.',
          'Relive the highlights of our events and discover who has been on our stage.'
        )}
      >
        <div className="flex flex-wrap gap-10 pt-4">
          <div>
            <b className="text-3xl font-bold block">{ARCHIVE_LIST.length}</b>
            <span className="text-xs text-muted">{t('Ediciones y actividades', 'Editions & activities')}</span>
          </div>
          <div>
            <b className="text-3xl font-bold block">{talkCount}</b>
            <span className="text-xs text-muted">{t('Charlas y masterclasses', 'Talks & masterclasses')}</span>
          </div>
          <div>
            <b className="text-3xl font-bold block">{STUDIOS_LIST.length}</b>
            <span className="text-xs text-muted">{t('Estudios y organizaciones', 'Studios & organisations')}</span>
          </div>
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="wrap space-y-10">
          <ArchiveFilters
            kind={kind}
            onKindChange={setKind}
            query={query}
            onQueryChange={setQuery}
          />

          <div className="space-y-8">
            {filteredEditions.map((ed) => (
              <EditionCard
                key={ed.id}
                edition={ed}
                isOpen={!!expandedIds[ed.id]}
                forceOpen={!!query.trim()}
                onToggle={() => toggleExpand(ed.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <StudiosExplorer />
    </>
  );
}
