import { demoCards } from './cards';

export function App() {
  return <>
    <header className="masthead"><div><strong>Sound Bank</strong><span>Simulation</span></div></header>
    <main>
      <h1>Your cards</h1>
      <p className="intro">View your debit cards and their current status.</p>
      <div className="wallet">
        {demoCards.map(card => <article key={card.id} aria-labelledby={card.id}>
          <div className={'face ' + card.tone} aria-hidden="true">
            <span>Sound Bank</span><span className="chip" /><span className="digits">•••• {card.lastFour}</span>
          </div>
          <div className="details">
            <h2 id={card.id}>{card.nickname}</h2>
            <p>Ending in {card.lastFour}</p>
            <p className="status">{card.status}</p>
          </div>
        </article>)}
      </div>
    </main>
  </>;
}
