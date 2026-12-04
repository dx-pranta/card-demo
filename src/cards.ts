export interface Card {
  id: string;
  nickname: string;
  lastFour: string;
  tone: 'ocean' | 'lavender';
  status: 'Active' | 'Frozen';
}

export const demoCards: readonly Card[] = [
  { id: 'everyday', nickname: 'Everyday debit', lastFour: '2048', tone: 'ocean', status: 'Active' },
  { id: 'travel', nickname: 'Travel debit', lastFour: '7316', tone: 'lavender', status: 'Active' },
];

export type UpdateCard = (id: Card['id'], status: Card['status']) => Promise<Card>;

export function createMockCardUpdater(): UpdateCard {
  const cards = new Map(demoCards.map(card => [card.id, card]));
  return async (id, status) => {
    await new Promise(resolve => setTimeout(resolve, 250));
    const card = cards.get(id);
    if (!card) throw new Error('Unknown card');
    const updated = { ...card, status };
    cards.set(id, updated);
    return updated;
  };
}
