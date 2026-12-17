import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useMobileNav } from './MobileNavContext';
import { useMainMenu } from '@/hooks/useMainMenu';
import { MenuAnchor } from './MenuAnchor';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

export function TopNavMobile() {
  const { isOpen, close } = useMobileNav();
  const site = useSiteSettings();
  const location = useLocation();
  const [openedTab, setOpenedTab] = useState<number | null>(null);
  const menu = useMainMenu();

  const toggleDropdown = (id: number) => {
    setOpenedTab((prev) => (prev === id ? null : id));
  };

  // Reset state on route change
  useEffect(() => {
    setOpenedTab(null);
    close();
  }, [location.key, close]);

  // Пока меню открыто, страница под ним не прокручивается; закрытие по Escape
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* Backdrop */}
      <div
        className="fixed inset-0 touch-none bg-black/40 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />
      {/* Drawer */}
      <div className="relative flex min-h-0 w-full max-w-xs flex-1 flex-col border-l border-gray-border bg-white shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-border">
          <h2 className="font-museo font-bold text-lg text-primary">Меню</h2>
          <button type="button" onClick={close} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4">
          <Link to="/search" onClick={close} className="block px-4 py-3 text-sm text-primary">
            Поиск по сайту
          </Link>
          {menu.map((link) => {
            const isDropdown = link.columns.length > 0;
            if (isDropdown) {
              return (
                <div key={link.id} className="border border-gray-border rounded-lg overflow-hidden">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-4 py-3 text-sm font-museo text-primary bg-gray-muted hover:bg-gray-200 transition-colors"
                    onClick={() => toggleDropdown(link.id)}
                    aria-expanded={openedTab === link.id}
                  >
                    {link.title}
                    <span className="text-xs shrink-0">
                      {openedTab === link.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </span>
                  </button>
                  {openedTab === link.id && (
                    <div className="border-t border-gray-border bg-white">
                      {link.columns.map((col, jx) => (
                        <div key={jx} className="border-l border-gray-border pl-2 space-y-1">
                          {col.map((sublink) => (
                            <MenuAnchor
                              key={sublink.id}
                              to={sublink.url}
                              onClick={close}
                              className="block px-4 py-2 text-sm font-museo text-primary hover:bg-accent hover:text-white transition-colors no-underline"
                            >
                              {sublink.title}
                            </MenuAnchor>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <MenuAnchor
                key={link.id}
                to={link.url}
                onClick={close}
                className="block px-4 py-3 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline"
              >
                {link.title}
              </MenuAnchor>
            );
          })}
        </div>
        <div className="p-4 border-t border-gray-border">
          <div className="text-xs font-museo text-gray-500 uppercase tracking-wider mb-2">Контакты</div>
          <p className="text-sm font-museo text-primary">{site.phone}</p>
          <p className="text-sm font-museo text-primary">{site.email}</p>
        </div>
      </div>
    </div>
  );
}
