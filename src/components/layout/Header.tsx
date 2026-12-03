import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu as MenuIcon } from 'lucide-react';
import { useMobileNav } from './MobileNavContext';

function readA11y() {
  try {
    return localStorage.getItem('a11y') === 'on';
  } catch {
    return false;
  }
}

export function Header() {
  const { toggle } = useMobileNav();
  const [a11y, setA11y] = useState(readA11y);

  useEffect(() => {
    document.documentElement.classList.toggle('a11y', a11y);
    try {
      localStorage.setItem('a11y', a11y ? 'on' : 'off');
    } catch {
      /* хранилище недоступно */
    }
  }, [a11y]);

  return (
    <header className="border-b border-line bg-white">
      <div className="mod-inner flex min-h-[100px] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-4 lg:max-w-[520px]">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">
            К
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold leading-6 text-primary">
              Коми-Пермяцкий профессионально-педагогический колледж
            </span>
            <span className="block text-[0.8125rem] text-ink-muted">ордена Знак Почёта</span>
          </span>
        </Link>

        <address className="hidden text-[0.8125rem] not-italic leading-5 text-ink-muted lg:block">
          г. Кудымкар, ул. Плеханова, 24
          <br />
          <a href="tel:+73426041108" className="text-ink-muted">+7 342 604 11 08</a> ·
          <br />
          <a href="mailto:kudkpppk@kudkpppk.permkrai.ru" className="text-ink-muted">
            kudkpppk@kudkpppk.permkrai.ru
          </a>
        </address>

        <button
          type="button"
          onClick={() => setA11y((v) => !v)}
          aria-pressed={a11y}
          className="order-last w-full rounded-md border border-primary px-4 py-2 text-left text-[0.8125rem] font-semibold leading-5 text-primary hover:bg-band md:order-none md:w-auto md:max-w-[202px]"
        >
          {a11y ? 'Обычная версия' : 'Версия для слабовидящих'}
        </button>

        <button
          type="button"
          onClick={toggle}
          className="rounded-lg p-2 text-primary hover:bg-band md:hidden"
          aria-label="Меню"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
