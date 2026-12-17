import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/hooks/useSiteSettings';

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
  ['Министерство науки и высшего образования РФ', 'https://minobrnauki.gov.ru/'],
  ['Институт развития образования Пермского края', 'http://iro.perm.ru/catalog.html?cid=7'],
  ['Официальное сообщество Минпросвещения России во ВКонтакте', 'https://vk.com/minprosvet'],
];

// Иконки соцсетей как на старом сайте (цветные, 32×32)
function VkIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M0 48C0 25.3725 0 14.0589 7.02944 7.02944C14.0589 0 25.3725 0 48 0H52C74.6275 0 85.941 0 92.9706 7.02944C100 14.0589 100 25.3725 100 48V52C100 74.6275 100 85.941 92.9706 92.9706C85.941 100 74.6275 100 52 100H48C25.3725 100 14.0589 100 7.02944 92.9706C0 85.941 0 74.6275 0 52V48Z" fill="white" />
      <path d="M53.2081 72.0419C30.4165 72.0419 17.4167 56.4169 16.875 30.4169H28.2917C28.6667 49.5002 37.0831 57.5835 43.7498 59.2502V30.4169H54.5002V46.8752C61.0835 46.1669 67.9994 38.6669 70.3327 30.4169H81.0829C79.2913 40.5835 71.7913 48.0835 66.4579 51.1669C71.7913 53.6669 80.3333 60.2085 83.5833 72.0419H71.7496C69.2079 64.1252 62.8752 58.0002 54.5002 57.1669V72.0419H53.2081Z" fill="#0077FF" />
    </svg>
  );
}

function MaxIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M75.0319 0H24.9681C11.1786 0 0 11.1786 0 24.9681V75.0319C0 88.8214 11.1786 100 24.9681 100H75.0319C88.8214 100 100 88.8214 100 75.0319V24.9681C100 11.1786 88.8214 0 75.0319 0Z" fill="white" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50.8211 87.8328C43.3204 87.8328 39.8347 86.7378 33.7758 82.3578C29.9433 87.2853 17.8072 91.1361 17.2779 84.5478C17.2779 79.6022 16.1829 75.423 14.9419 70.8605C13.4637 65.2395 11.7847 58.9797 11.7847 49.9097C11.7847 28.247 29.5601 11.95 50.6204 11.95C71.6989 11.95 88.2151 29.0501 88.2151 50.1104C88.2858 70.845 71.5556 87.7222 50.8211 87.8328ZM51.1314 30.6743C40.875 30.1451 32.8815 37.2443 31.1113 48.3767C29.6513 57.5929 32.2428 68.8165 34.451 69.4005C35.5095 69.656 38.174 67.5025 39.8347 65.8418C42.5808 67.7388 45.7787 68.8782 49.1057 69.145C59.733 69.6562 68.8137 61.5656 69.5272 50.95C69.9426 40.3118 61.7602 31.3014 51.1314 30.6926V30.6743Z"
        fill="url(#footer-max-gradient)"
      />
      <defs>
        <linearGradient id="footer-max-gradient" x1="20.7918" y1="69.8267" x2="88.1682" y2="49.8412" gradientUnits="userSpaceOnUse">
          <stop stopColor="#44CCFF" />
          <stop offset="0.662" stopColor="#5533EE" />
          <stop offset="1" stopColor="#9933DD" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const SOCIAL = [
  { title: 'ВКонтакте', href: 'https://vk.com/politeh_kud', Icon: VkIcon },
  { title: 'MAX', href: 'https://max.ru/id8107000417_gos', Icon: MaxIcon },
];

export function Footer() {
  const site = useSiteSettings();

  return (
    <footer className="bg-primary text-[13px] leading-[22px] text-white">
      <div className="wide py-8">
        <div className="border-b border-white/40 pb-3 text-sm font-bold uppercase">
          {site.footerName}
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
              {SOCIAL.map(({ title, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={title}
                  className="flex hover:opacity-90"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          {/* На телефоне кнопка на всю ширину, при наведении становится белой (как на старом сайте) */}
          <Link
            to="/sitemap"
            className="flex w-full items-center justify-center gap-1 self-start rounded-lg bg-white/[0.125] px-3 py-2 font-medium text-white no-underline transition-all duration-300 hover:bg-white hover:text-primary md:w-fit"
          >
            <svg viewBox="0 0 640 640" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M576 112C576 100.9 570.3 90.6 560.8 84.8C551.3 79 539.6 78.4 529.7 83.4L413.5 141.5L234.1 81.6C226 78.9 217.3 79.5 209.7 83.3L81.7 147.3C70.8 152.8 64 163.9 64 176L64 528C64 539.1 69.7 549.4 79.2 555.2C88.7 561 100.4 561.6 110.3 556.6L226.4 498.5L405.8 558.3C413.9 561 422.6 560.4 430.2 556.6L558.2 492.6C569 487.2 575.9 476.1 575.9 464L575.9 112zM256 440.9L256 156.4L384 199.1L384 483.6L256 440.9z" />
            </svg>
            Карта сайта
          </Link>
        </div>
        <div className="pt-3 text-xs">© 2014-{new Date().getFullYear()} КПППК</div>
      </div>
    </footer>
  );
}
