import type { Card } from './cards';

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
              <p className="status" data-state={card.status}>{card.status}</p>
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

export function Activity({ entries }: { entries: readonly Card[] }) {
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
            {entries.map((card, index) => (
              <li key={index}>
                <span><strong>{card.nickname}</strong><small>Ending in {card.lastFour}</small></span>
                <span>{card.status === 'Frozen' ? 'Card frozen' : 'Card unfrozen'}</span>
              </li>
            )).reverse()}
          </ol>
        )}
        <p className="scope">Card status and activity reset when you reload. This simulation uses sample debit cards.</p>
      </section>
    </div>
  );
}
