import { Link, useLocation } from 'react-router-dom';
import type { SideMenuItem } from '@/types';

interface Props {
  navlinks: SideMenuItem[];
}

export function SideMenuDesktop({ navlinks }: Props) {
  const location = useLocation();
  return (
    <aside className="sidemenu hidden md:block">
      <nav className="space-y-px">
        {navlinks
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((link) => (
            <Link
              key={link.url}
              to={link.url}
              className={`
                sidemenu-link block px-3 py-1.5 text-xs font-bold uppercase leading-[19px] transition-colors
                ${location.pathname === link.url ? 'bg-primary-light text-white' : 'bg-[#f9f7f8] text-gray-800 hover:text-accent'}
              `}
            >
              {link.title}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
