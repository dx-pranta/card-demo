import { useState } from 'react';
import type { Card } from '../cards';
import type { CardActivity } from '../useCardSession';

type ActivityFilter = 'all' | CardActivity['change'];

const activityFilters: ReadonlyArray<{ value: ActivityFilter; label: string }> = [
  { value: 'all', label: 'All changes' },
  { value: 'freeze', label: 'Frozen' },
  { value: 'unfreeze', label: 'Unfrozen' },
];

interface ActivityPageProps {
  cards: readonly Card[];
  entries: readonly CardActivity[];
}

export function ActivityPage({ cards, entries }: ActivityPageProps) {
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [cardId, setCardId] = useState('');
  const visibleEntries = entries.filter(entry =>
    (!cardId || entry.cardId === cardId) && (filter === 'all' || entry.change === filter)
  );
  const changeMessage = filter === 'freeze' ? 'No freeze changes this session' : 'No unfreeze changes this session';

  return (
    <div className="activity-page page-width">
      <section className="activity" aria-labelledby="activity-heading">
        <h2 id="activity-heading" className="section-heading">Session activity</h2>
        <fieldset className="activity-filter">
          <legend>Filter by change</legend>
          <div className="activity-filter-options">
            {activityFilters.map(({ value, label }) => (
              <label key={value}>
                <input
                  type="radio"
                  name="activity-filter"
                  value={value}
                  checked={filter === value}
                  onChange={() => setFilter(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="activity-card-filter">
          Filter by card
          <select value={cardId} onChange={event => setCardId(event.target.value)}>
            <option value="">All cards</option>
            {cards.map(card => <option key={card.id} value={card.id}>{card.nickname}</option>)}
          </select>
        </label>
        {entries.length === 0 ? (
          <div className="activity-empty">
            <p>Successful freeze and unfreeze changes will appear here.</p>
            <a className="page-link" href="#cards">Manage cards</a>
          </div>
        ) : visibleEntries.length === 0 ? (
          <p className="activity-no-matches">{cardId ? 'No activity matches these filters' : changeMessage}</p>
        ) : (
          <ol reversed role="list">
            {visibleEntries.map(entry => (
              <li key={entry.sequence}>
                <span><strong>{entry.nickname}</strong><small>Ending in {entry.lastFour}</small></span>
                <span>{entry.change === 'freeze' ? 'Card frozen' : 'Card unfrozen'}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="scope">Card status and activity reset when you reload. This simulation uses sample debit cards.</p>
      </section>
    </div>
  );
}
