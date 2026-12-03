import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MAIN_MENU } from '@/data/mainMenu';
import { ChevronDown } from 'lucide-react';

const ITEM = 'flex items-center gap-1 px-2.5 py-2 text-[11px] font-bold uppercase text-white hover:underline';

export function TopNavDesktop() {
  const location = useLocation();
  const [openKey, setOpenKey] = useState('');

  useEffect(() => {
    setOpenKey('');
  }, [location.key]);

  const columns = (MAIN_MENU.find((l) => l.key === openKey)?.sublinks ?? []).filter((c) => c.length > 0);

  return (
    <nav className="relative z-40 hidden bg-accent md:block">
      <div className="flex min-h-[53px] flex-wrap items-center justify-center gap-x-2 px-4">
        {MAIN_MENU.map((link) =>
          link.href ? (
            <Link key={link.key} to={link.href} className={ITEM}>{link.title}</Link>
          ) : (
            <button
              key={link.key}
              type="button"
              className={ITEM}
              onClick={() => setOpenKey((k) => (k === link.key ? '' : link.key))}
              aria-expanded={openKey === link.key}
            >
              {link.title}
              <ChevronDown className="h-3 w-3" />
            </button>
          )
        )}
      </div>

      {columns.length > 0 && (
        <div
          className="wide absolute inset-x-0 top-full grid gap-4 rounded-b-lg bg-white py-4 shadow-xl"
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          {columns.map((col, i) => (
            <div key={i}>
              {col.map((sub) => (
                <Link key={sub.url} to={sub.url} className="block rounded px-3 py-2 text-sm text-primary hover:bg-gray-muted">
                  {sub.title}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
