import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MAIN_MENU } from '@/data/mainMenu';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ITEM = 'flex items-center gap-1 px-2.5 py-2 text-[13px] font-bold uppercase text-white';

export function TopNavDesktop() {
  const location = useLocation();
  const [openKey, setOpenKey] = useState('');

  useEffect(() => {
    setOpenKey('');
  }, [location.key]);

  const columns = (MAIN_MENU.find((l) => l.key === openKey)?.sublinks ?? []).filter((c) => c.length > 0);

  return (
    <nav className="relative z-40 hidden bg-accent font-[Helvetica,Arial,sans-serif] md:block">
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
              {openKey === link.key ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )
        )}
      </div>

      {columns.length > 0 && (
        <div className="absolute inset-x-0 top-full bg-white pb-5 pt-5 shadow-sm">
          <div
            className="mx-auto grid w-full max-w-[1470px] px-4"
            style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
          >
            {columns.map((col, i) => (
              <div key={i}>
                {col.map((sub) => (
                  <Link key={sub.url} to={sub.url} className="block px-3 py-1.5 text-[15px] leading-5 text-black hover:text-gray-500">
                    {sub.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
