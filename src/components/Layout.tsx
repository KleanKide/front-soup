import type { ReactNode } from 'react';
import type { Company } from '../lib/types';
import { homeHref } from '../router';
import { useTheme } from '../lib/theme';
import LinkList from './LinkList';

type Props = { company: Company; children: ReactNode };

export default function Layout({ company, children }: Props) {
  const { theme, toggle } = useTheme();

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-row">
          <a className="brand" href={homeHref} dir="auto">{company.name}</a>
          <nav className="header-nav" aria-label="Main">
            <a className="nav-link" href={homeHref}>All projects</a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={toggle}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <p className="footer-name" dir="auto">{company.name}</p>
          {company.email && (
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          )}
          <LinkList links={company.links} />
        </div>
      </footer>
    </>
  );
}
