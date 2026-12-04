import { useEffect, useRef, useState } from 'react';
import { Activity, Overview } from './DemoPages';
import { CardPanel } from './CardPanel';
import { createMockCardUpdater, demoCards, type Card, type UpdateCard } from './cards';

const pages = [
  { id: 'overview', title: 'Overview', description: 'See your debit cards and check their current status.' },
  { id: 'cards', title: 'Cards', description: 'Freeze a misplaced debit card and unfreeze it when you find it.' },
  { id: 'activity', title: 'Activity', description: 'Review changes to your debit cards during this session.' },
] as const;

function currentPage() {
  return pages.find(page => '#' + page.id === window.location.hash) ?? pages[0];
}

export function App({ updateCard }: { updateCard?: UpdateCard }) {
  const [page, setPage] = useState(currentPage);
  const previousPage = useRef(page);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function navigate() {
      setPage(currentPage());
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  useEffect(() => {
    document.title = page.title + ' | Sound Bank';
    if (previousPage.current !== page) {
      previousPage.current = page;
      heading.current?.focus();
    }
  }, [page]);

  const [mockUpdate] = useState(createMockCardUpdater);
  const [cards, setCards] = useState(demoCards);
  const [activity, setActivity] = useState<Card[]>([]);

  function recordChange(card: Card) {
    setCards(previous => previous.map(current => current.id === card.id ? card : current));
    setActivity(previous => [...previous, card]);
  }

  return <>
    <header className="masthead">
      <div className="page-width">
        <strong><span className="brand-mark" aria-hidden="true" />Sound Bank</strong>
        <span className="mode">Fictional banking demo</span>
      </div>
      <nav className="site-nav" aria-label="Main navigation">
        <ul className="page-width">
          {pages.map(item => (
            <li key={item.id}>
              <a href={'#' + item.id} aria-current={page === item ? 'page' : undefined}>{item.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
    <main>
      <div className="hero">
        <div className="page-width">
          <h1 ref={heading} tabIndex={-1}>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </div>
      {page.id === 'overview' && <Overview cards={cards} />}
      {page.id === 'activity' && <Activity entries={activity} />}
      <div className="workspace page-width" hidden={page.id !== 'cards'}>
        <section aria-labelledby="cards-heading">
          <h2 id="cards-heading" className="section-heading">Your cards</h2>
          <div className="wallet">
            {cards.map(card => <CardPanel key={card.id} card={card} updateCard={updateCard ?? mockUpdate} onChange={recordChange} />)}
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
    </main>
    <footer><div className="page-width">Sound Bank · Card controls simulation</div></footer>
  </>;
}
