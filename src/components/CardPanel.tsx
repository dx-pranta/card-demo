import { CardStatusBadge } from './CardStatusBadge';
import { cardUpdateError, type Card } from '../cards';
import type { SessionCard } from '../useCardSession';

export function CardPanel({ entry: { card, update }, onToggle }: {
  entry: SessionCard;
  onToggle: (id: Card['id']) => void;
}) {
  const busy = update === 'pending';
  const action = card.status === 'Active' ? 'Freeze card' : 'Unfreeze card';

  return <article aria-labelledby={card.id}>
    <div className={'face ' + card.tone} aria-hidden="true">
      <span translate="no">Sound Bank</span><span className="chip" /><span className="digits">•••• {card.lastFour}</span>
    </div>
    <div className="details">
      <h3 id={card.id}>{card.nickname}</h3>
      <p className="card-number">Ending in {card.lastFour}</p>
      <CardStatusBadge status={card.status} />
      <button type="button" aria-label={action + ': ' + card.nickname} aria-disabled={busy} onClick={() => onToggle(card.id)}>
        {action}
      </button>
      {busy && <p className="update-progress" aria-hidden="true">Updating…</p>}
      {update === 'failed' && <p className="error">{cardUpdateError(card)}</p>}
    </div>
  </article>;
}
