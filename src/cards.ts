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
