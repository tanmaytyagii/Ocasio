import Link from 'next/link';
import { guidePath, type guides } from './content';

export function GuideCards({ items }: { items: typeof guides }) {
  return (
    <ul className="guide-grid">
      {items.map(guide => (
        <li key={guide.slug}>
          <Link className="guide-card" href={guidePath(guide.slug)}>
            <span className={`guide-art guide-art--${guide.theme}`} aria-hidden="true"><span /></span>
            <div className="guide-card-copy">
              <span className="guide-topic">{guide.topic}</span>
              <h3>{guide.title}</h3>
              <p className="guide-card-description">{guide.description}</p>
              <span className="guide-arrow" aria-hidden="true">↗</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
