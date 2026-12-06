import { useEffect, useRef, useState } from 'react';
import { ActivityPage } from './pages/ActivityPage';
import { OverviewPage } from './pages/OverviewPage';
import { CardsPage } from './pages/CardsPage';
import { cardUpdateError, type UpdateCard } from './cards';
import { useCardSession } from './useCardSession';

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
  const main = useRef<HTMLElement>(null);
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

  const { cards, activity, toggleCard } = useCardSession(updateCard);

  return <>
    <a className="skip-link" href="#main-content" onClick={event => {
      event.preventDefault();
      main.current?.focus();
    }}>Skip to main content</a>
    <div className="sr-only">
      {cards.map(({ card, update }) => (
        <div key={card.id}>
          <div role="status">
            {update === 'pending' && `Updating ${card.nickname}…`}
            {update === 'succeeded' && `${card.nickname} is now ${card.status.toLowerCase()}.`}
          </div>
          <div role="alert">{update === 'failed' && cardUpdateError(card)}</div>
        </div>
      ))}
    </div>
    <header className="masthead">
      <div className="page-width">
        <strong translate="no"><span className="brand-mark" aria-hidden="true" />Sound Bank</strong>
        <span className="mode">Fictional banking demo</span>
      </div>
    </header>
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="page-width">
        {pages.map(item => (
          <li key={item.id}>
            <a href={'#' + item.id} aria-current={page === item ? 'page' : undefined}>{item.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    <main id="main-content" ref={main} tabIndex={-1}>
      <div className="hero">
        <div className="page-width">
          <h1 ref={heading} tabIndex={-1}>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </div>
      {page.id === 'overview' && <OverviewPage cards={cards.map(entry => entry.card)} />}
      {page.id === 'activity' && <ActivityPage cards={cards.map(entry => entry.card)} entries={activity} />}
      {page.id === 'cards' && <CardsPage cards={cards} onToggle={toggleCard} />}
    </main>
    <footer><div className="page-width"><span translate="no">Sound Bank</span> · Card controls simulation</div></footer>
  </>;
}
