import { useRef, useState } from 'react';
import type { Card, UpdateCard } from './cards';

export function CardPanel({ card, updateCard, onChange }: {
  card: Card;
  updateCard: UpdateCard;
  onChange: (card: Card) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const inFlight = useRef(false);
  const action = card.status === 'Active' ? 'Freeze card' : 'Unfreeze card';

  async function toggle() {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError('');
    setAnnouncement('');
    try {
      const updated = await updateCard(card.id, card.status === 'Active' ? 'Frozen' : 'Active');
      onChange(updated);
      setAnnouncement(updated.nickname + ' is now ' + updated.status.toLowerCase() + '.');
    } catch {
      setError('Could not update ' + card.nickname + '. Try again.');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return <article aria-labelledby={card.id}>
    <div className={'face ' + card.tone} aria-hidden="true">
      <span>Sound Bank</span><span className="chip" /><span className="digits">•••• {card.lastFour}</span>
    </div>
    <div className="details">
      <h3 id={card.id}>{card.nickname}</h3>
      <p className="card-number">Ending in {card.lastFour}</p>
      <p className="status" data-state={card.status}>{card.status}</p>
      <button type="button" aria-label={action + ': ' + card.nickname} aria-disabled={busy} onClick={toggle}>
        {busy ? 'Updating…' : action}
      </button>
      <div className="sr-only" role="status">{announcement}</div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  </article>;
}
