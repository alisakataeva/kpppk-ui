import { Link } from 'react-router-dom';
import { Map as MapIcon } from 'lucide-react';

const SECTIONS = [
  ['Сведения об образовательной организации', '/page/commoninfo/index'],
  ['Абитуриентам', '/page/applicants/admission'],
  ['Студентам', '/page/students/info'],
  ['Профессионалитет', '/prof'],
  ['Чемпионат', '/champ'],
  ['Новости', '/news'],
];

const USEFUL = [
  ['Министерство просвещения Российской Федерации', 'https://edu.gov.ru/'],
  ['Министерство образования и науки Пермского края', 'http://minobr.permkrai.ru/'],
  ['Институт развития образования Пермского края', 'http://iro.perm.ru/catalog.html?cid=7'],
  ['Официальное сообщество Минпросвещения России во ВКонтакте', 'https://vk.com/minprosvet'],
];

const SOCIAL = [
  ['VK', 'https://vk.com/politeh_kud'],
  ['MAX', 'https://max.ru/id8107000417_gos'],
];

export function Footer() {
  return (
    <footer className="bg-primary text-[13px] leading-[22px] text-white">
      <div className="wide py-8">
        <div className="border-b border-white/40 pb-3 text-sm font-bold uppercase">
          Коми-Пермяцкий профессионально-педагогический колледж
        </div>
        <div className="grid gap-6 border-b border-white/40 px-3 py-4 md:grid-cols-[1fr_1.5fr_1fr_auto]">
          <div>
            <div className="font-bold">Разделы сайта:</div>
            {SECTIONS.map(([title, to]) => (
              <Link key={to} to={to} className="block text-white hover:opacity-80">{title}</Link>
            ))}
          </div>
          <div>
            <div className="font-bold">Полезные ссылки:</div>
            {USEFUL.map(([title, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="block text-white hover:opacity-80">
                {title}
              </a>
            ))}
          </div>
          <div>
            <div className="font-bold">Социальные сети:</div>
            <div className="mt-2 flex gap-2">
              {SOCIAL.map(([title, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[10px] font-bold text-accent-dark"
                >
                  {title}
                </a>
              ))}
            </div>
          </div>
          <Link to="/sitemap" className="flex h-9 w-fit items-center gap-2 rounded-lg bg-white/10 px-4 font-bold text-white hover:bg-white/20">
            <MapIcon className="h-4 w-4" /> Карта сайта
          </Link>
        </div>
        <div className="pt-3 text-xs">© 2014-{new Date().getFullYear()} КПППК</div>
      </div>
    </footer>
  );
}
