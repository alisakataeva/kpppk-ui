import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  url: string;
  className?: string;
  label?: string;
  children: ReactNode;
}

/** Внутренние ссылки (/news/1) идут через роутер, внешние открываются в новой вкладке. */
export function SlideLink({ url, className, label, children }: Props) {
  if (url.startsWith('/')) {
    return (
      <Link to={url} className={className} aria-label={label}>
        {children}
      </Link>
    );
  }
  return (
    <a href={url} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
