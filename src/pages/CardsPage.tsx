import type { Card } from '../cards';
import { CardPanel } from '../components/CardPanel';
import type { SessionCard } from '../useCardSession';

export function CardsPage({ cards, onToggle }: {
  cards: readonly SessionCard[];
  onToggle: (id: Card['id']) => void;
}) {
  return (
    <div className="workspace page-width">
      <section aria-labelledby="cards-heading">
        <h2 id="cards-heading" className="section-heading">Your cards</h2>
        <div className="wallet">
          {cards.map(entry => <CardPanel key={entry.card.id} entry={entry} onToggle={onToggle} />)}
        </div>
      </section>
      <aside aria-labelledby="guide-heading">
        <h2 id="guide-heading" className="section-heading">Card controls guide</h2>
        <dl className="guide">
          <dt>Misplaced a card?</dt>
          <dd>Use Freeze card on the card you want to pause. Your other card keeps its current status.</dd>
          <dt>Found it again?</dt>
          <dd>Use Unfreeze card to return it to active status.</dd>
        </dl>
        <p className="scope">Card status and activity reset when you reload. This demo uses sample cards and does not process payments.</p>
      </aside>
    </div>
  );
}
