import { Link } from 'react-router-dom';

const SECTIONS = [
  { title: 'Сведения об образовательной организации', to: '/page/commoninfo/index' },
  { title: 'Абитуриентам', to: '/page/applicants/admission' },
  { title: 'Студентам', to: '/page/students/info' },
  { title: 'Новости', to: '/news' },
];

const USEFUL = [
  { title: 'Минпросвещения России', href: 'https://edu.gov.ru/' },
  { title: 'Минобразования Пермского края', href: 'https://minobr.permkrai.ru/' },
  { title: 'ВКонтакте', href: 'https://vk.com/politeh_kud' },
];

const MORE = [
  { title: 'Институт развития образования Пермского края', href: 'http://iro.perm.ru/catalog.html?cid=7' },
  { title: 'Минпросвещения во ВКонтакте', href: 'https://vk.com/minprosvet' },
  { title: 'MAX', href: 'https://max.ru/id8107000417_gos' },
];

export function Footer() {
  return (
    <footer className="bg-primary text-sm leading-[21px] text-white">
      <div className="mod-inner py-11">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-2 font-bold">Коми-Пермяцкий профессионально-педагогический колледж</div>
            <div>619000, г. Кудымкар, ул. Плеханова, 24</div>
          </div>
          <div>
            <div className="font-bold">Разделы сайта</div>
            {SECTIONS.map((l) => (
              <Link key={l.to} to={l.to} className="block text-white hover:underline">{l.title}</Link>
            ))}
          </div>
          <div>
            <div className="font-bold">Полезные ссылки</div>
            {USEFUL.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="block text-white hover:underline">
                {l.title}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-white/70">
          <span>© 2014-{new Date().getFullYear()} КПППК</span>
          <Link to="/sitemap" className="text-white/70 hover:underline">Карта сайта</Link>
          {MORE.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:underline">
              {l.title}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
