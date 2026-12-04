import { CardStatusBadge } from './CardStatusBadge';
import type { Card } from './cards';
import type { CardActivity } from './useCardSession';

export function Overview({ cards }: { cards: readonly Card[] }) {
  return (
    <div className="overview page-width">
      <section aria-labelledby="overview-cards-heading">
        <h2 id="overview-cards-heading" className="section-heading">Your debit cards</h2>
        <div className="card-summaries">
          {cards.map(card => (
            <article className="card-summary" key={card.id} aria-labelledby={'summary-' + card.id}>
              <span className={'card-summary-marker ' + card.tone} aria-hidden="true">••••</span>
              <div className="card-summary-info">
                <h3 id={'summary-' + card.id}>{card.nickname}</h3>
                <p>Ending in {card.lastFour}</p>
              </div>
              <CardStatusBadge status={card.status} />
            </article>
          ))}
        </div>
        <div className="overview-actions">
          <a className="page-link" href="#cards">Manage cards</a>
          <a className="text-link" href="#activity">View activity</a>
        </div>
      </section>
    </div>
  );
}

export function Activity({ entries }: { entries: readonly CardActivity[] }) {
  return (
    <div className="activity-page page-width">
      <section className="activity" aria-labelledby="activity-heading">
        <h2 id="activity-heading" className="section-heading">Session activity</h2>
        {entries.length === 0 ? (
          <div className="activity-empty">
            <p>Successful freeze and unfreeze changes will appear here.</p>
            <a className="page-link" href="#cards">Manage cards</a>
          </div>
        ) : (
          <ol reversed>
            {entries.map(entry => (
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
