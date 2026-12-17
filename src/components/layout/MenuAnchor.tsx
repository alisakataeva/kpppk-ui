import { Link } from 'react-router-dom';

interface Props {
  to: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

/** Ссылка из меню: страницы сайта открываются через роутер, внешние адреса и файлы обычной ссылкой. */
export function MenuAnchor({ to, children, ...rest }: Props) {
  if (/^https?:\/\//i.test(to)) {
    return <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
  }
  if (to.startsWith('/media/')) {
    return <a href={to} {...rest}>{children}</a>;
  }
  return <Link to={to} {...rest}>{children}</Link>;
}
