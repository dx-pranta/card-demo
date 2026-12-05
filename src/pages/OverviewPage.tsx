import { CardStatusBadge } from '../components/CardStatusBadge';
import type { Card } from '../cards';

export function OverviewPage({ cards }: { cards: readonly Card[] }) {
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
