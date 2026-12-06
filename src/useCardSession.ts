import { useRef, useState } from 'react';
import { demoCards, simulateCardUpdate, type Card, type UpdateCard } from './cards';

type CardUpdate = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface SessionCard {
  card: Card;
  update: CardUpdate;
}

export interface CardActivity {
  sequence: number;
  cardId: Card['id'];
  nickname: Card['nickname'];
  lastFour: Card['lastFour'];
  change: 'freeze' | 'unfreeze';
}

interface CardSession {
  cards: SessionCard[];
  activity: CardActivity[];
}

export function useCardSession(updateCard: UpdateCard = simulateCardUpdate) {
  const [session, setSession] = useState<CardSession>(() => ({
    cards: demoCards.map(card => ({ card, update: 'idle' })),
    activity: [],
  }));
  const pending = useRef(new Set<Card['id']>());

  async function toggleCard(id: Card['id']) {
    const selected = session.cards.find(entry => entry.card.id === id);
    if (!selected || pending.current.has(id)) return;

    const { card } = selected;
    pending.current.add(id);
    setSession(previous => ({
      ...previous,
      cards: previous.cards.map(entry => entry.card.id === id ? { card, update: 'pending' } : entry),
    }));

    try {
      const updated = await updateCard(id, card.status === 'Active' ? 'Frozen' : 'Active');
      setSession(previous => ({
        cards: previous.cards.map(entry => entry.card.id === id ? { card: updated, update: 'succeeded' } : entry),
        activity: [{
          sequence: previous.activity.length + 1,
          cardId: id,
          nickname: updated.nickname,
          lastFour: updated.lastFour,
          change: updated.status === 'Frozen' ? 'freeze' : 'unfreeze',
        }, ...previous.activity],
      }));
    } catch {
      setSession(previous => ({
        ...previous,
        cards: previous.cards.map(entry => entry.card.id === id ? { card, update: 'failed' } : entry),
      }));
    } finally {
      pending.current.delete(id);
    }
  }

  return { ...session, toggleCard };
}
