import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { Search, Mail, Phone, MapPin, Menu as MenuIcon } from 'lucide-react';
import { useMobileNav } from './MobileNavContext';
import { img } from '@/lib/assets';

export function Header() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const { toggle } = useMobileNav();

  const goToSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/search?text=${encodeURIComponent(searchText)}`);
  };

  return (
    <header className="bg-white">
      <div className="flex min-h-[83px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 lg:px-6">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-4 md:flex-none">
          <img src={img('logo.svg')} alt="Логотип КПППК" className="h-[52px] w-[52px] shrink-0" />
          <span className="min-w-0 text-sm font-bold uppercase leading-[18px] text-primary">
            <span className="block">Коми-Пермяцкий профессионально-педагогический колледж</span>
            <span className="block">Ордена знак Почёта</span>
          </span>
        </Link>

        <form role="search" onSubmit={goToSearch} className="hidden items-center gap-2 md:flex">
          <input
            type="search"
            aria-label="Поиск по сайту"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="h-[30px] w-[180px] rounded-full border-2 border-accent-dark px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button type="submit" aria-label="Найти" className="text-accent-dark">
            <Search className="h-5 w-5" />
          </button>
        </form>

        <div className="hidden flex-col items-end gap-1 text-[11px] text-primary md:flex">
          <span className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-accent" />
            619000 Пермский край, г. Кудымкар, ул. Плеханова, 24
          </span>
          <span className="flex gap-3">
            <a href="tel:+73426041108" className="flex items-center gap-1 text-primary">
              <Phone className="h-3 w-3 text-accent" /> +7 342 604 11 08
            </a>
            <a href="mailto:kudkpppk@kudkpppk.permkrai.ru" className="flex items-center gap-1 text-primary">
              <Mail className="h-3 w-3 text-accent" /> kudkpppk@kudkpppk.permkrai.ru
            </a>
          </span>
        </div>

        <button type="button" onClick={toggle} className="p-2 text-primary md:hidden" aria-label="Меню">
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
