import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useMainMenu } from '@/hooks/useMainMenu';
import { MenuAnchor } from './MenuAnchor';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ITEM = 'flex items-center gap-1 px-2.5 py-2 text-[13px] font-bold uppercase text-white';

export function TopNavDesktop() {
  const location = useLocation();
  const [openKey, setOpenKey] = useState<number | null>(null);
  const menu = useMainMenu();

  useEffect(() => {
    setOpenKey(null);
  }, [location.key]);

  const columns = menu.find((l) => l.id === openKey)?.columns ?? [];

  return (
    <nav className="relative z-40 hidden bg-accent font-[Helvetica,Arial,sans-serif] md:block">
      <div className="flex min-h-[53px] flex-wrap items-center justify-center gap-x-2 px-4">
        {menu.map((link) =>
          link.columns.length === 0 ? (
            <MenuAnchor key={link.id} to={link.url} className={ITEM}>{link.title}</MenuAnchor>
          ) : (
            <button
              key={link.id}
              type="button"
              className={ITEM}
              onClick={() => setOpenKey((k) => (k === link.id ? null : link.id))}
              aria-expanded={openKey === link.id}
            >
              {link.title}
              {openKey === link.id ? (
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
                  <MenuAnchor key={sub.id} to={sub.url} className="block px-3 py-1.5 text-[15px] leading-5 text-black hover:text-gray-500">
                    {sub.title}
                  </MenuAnchor>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
