import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { MAIN_MENU } from '@/data/mainMenu';
import { SearchForm } from './SearchForm';

const ITEM = 'py-1 text-sm font-semibold text-white hover:underline underline-offset-4';

export function TopNavDesktop() {
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const [openKey, setOpenKey] = useState('');

  // Закрываем меню при переходе на другую страницу
  useEffect(() => {
    setOpenKey('');
  }, [location.key]);

  // ...а также по Escape и клику вне меню
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenKey('');
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenKey('');
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const columns = (MAIN_MENU.find((l) => l.key === openKey)?.sublinks ?? []).filter((c) => c.length > 0);

  return (
    <nav ref={navRef} className="hidden bg-primary md:block">
      <div className="mod-inner relative flex min-h-[59px] items-center justify-between gap-6 py-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:gap-x-8">
          {MAIN_MENU.map((link) =>
            link.href ? (
              <Link key={link.key} to={link.href} className={ITEM}>
                {link.title}
              </Link>
            ) : (
              <button
                key={link.key}
                type="button"
                className={`${ITEM} ${openKey === link.key ? 'underline' : ''}`}
                onClick={() => setOpenKey((k) => (k === link.key ? '' : link.key))}
                aria-expanded={openKey === link.key}
              >
                {link.title}
              </button>
            )
          )}
        </div>
        <SearchForm className="w-[200px] shrink-0" />

        {columns.length > 0 && (
          <div
            className="box absolute left-4 right-4 top-full z-40 grid gap-4 p-4 shadow-xl"
            style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
          >
            {columns.map((col, i) => (
              <div key={i}>
                {col.map((sub) => (
                  <Link key={sub.url} to={sub.url} className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-band">
                    {sub.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
