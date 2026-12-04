import { useState } from 'react';
import { CardPanel } from './CardPanel';
import { createMockCardUpdater, demoCards, type UpdateCard } from './cards';

export function App({ updateCard }: { updateCard?: UpdateCard }) {
  const [mockUpdate] = useState(createMockCardUpdater);
  return <>
    <header className="masthead"><div><strong>Sound Bank</strong><span>Simulation</span></div></header>
    <main>
      <h1>Your cards</h1>
      <p className="intro">View your debit cards and manage their simulated status.</p>
      <div className="wallet">
        {demoCards.map(card => <CardPanel key={card.id} initialCard={card} updateCard={updateCard ?? mockUpdate} />)}
      </div>
    </main>
  </>;
}
