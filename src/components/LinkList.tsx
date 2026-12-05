import type { LinkItem } from '../lib/types';

export default function LinkList({ links }: { links: LinkItem[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="links">
      {links.map((l, i) => {
        const external = l.url.startsWith('http');
        return (
          <li key={i}>
            <a
              href={l.url}
              dir="auto"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {l.label}
            </a>
            {l.kind !== 'link' && <span className="kind">{l.kind}</span>}
          </li>
        );
      })}
    </ul>
  );
}
