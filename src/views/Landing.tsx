import { Link } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { ArrowRight, Baby, Bug, Hammer, Utensils, Wrench, type LucideIcon } from 'lucide-react';
import { Loader } from '@/components/ui/Loader';
import { useNewsLanding, useSlider } from '@/hooks/useApi';
import { HeroSlider, SLIDE_ASPECT } from '@/components/slider/HeroSlider';
import { mediaUrl, feedbackApi } from '@/services/api';
import { img } from '@/lib/assets';
import { useSiteSettings } from '@/hooks/useSiteSettings';

// Специальности пока заданы вручную: страниц отдельных специальностей ещё нет.
// Когда появятся, достаточно указать адрес в поле `to`, и блок станет ссылкой.
const SPECIALTIES: { name: string; icon: LucideIcon; to?: string }[] = [
  { name: 'Мастер отделочных строительных и декоративных работ', icon: Hammer },
  { name: 'Сетевое и системное администрирование', icon: Bug },
  { name: 'Электромонтажник по силовым сетям и электрооборудования', icon: Wrench },
  { name: 'Дошкольное образование', icon: Baby },
  { name: 'Поварское и кондитерское дело', icon: Utensils },
];

const CIRCLE = 'mx-auto mb-3.5 flex h-24 w-24 items-center justify-center rounded-full md:mb-[18px] md:h-[120px] md:w-[120px]';
const ITEM = 'block px-2 text-sm leading-[19px] text-gray-900 no-underline md:px-6 md:text-[15px] md:leading-5';

export function Landing() {
  const { data: news, isPending: newsPending } = useNewsLanding();
  const { data: slides, isPending: sliderPending } = useSlider();
  const site = useSiteSettings();

  return (
    <main>
      {/* Слайдер */}
      <section>
        {sliderPending ? (
          <div className={`w-full animate-pulse bg-gray-100 ${SLIDE_ASPECT}`} />
        ) : slides && slides.length > 0 ? (
          <HeroSlider slides={slides} />
        ) : (
          <StaticBanner />
        )}
      </section>

      {/* Новости */}
      <section className="bg-[#f9f7f8] py-8">
        <div className="wide">
          <h2 className="old-title">Новости</h2>
          {newsPending ? (
            <Loader size={32} wrapperClassName="pt-6" />
          ) : (
            <div className="grid gap-x-8 gap-y-5 px-4 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {(news ?? []).slice(0, 8).map((n) => (
                <Link key={n.id} to={`/news/${n.id}`} className="block text-primary no-underline hover:opacity-80">
                  <img src={mediaUrl(n.image)} alt="" className="aspect-[2/1] w-full rounded-lg object-cover" />
                  <h3 className="mt-5 text-[15px] font-medium leading-[22px]">{n.title}</h3>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-8 text-right">
            <Link to="/news" className="blue-btn">Показать больше</Link>
          </div>
        </div>
      </section>

      {/* Специальности */}
      <section className="mx-auto max-w-[1680px] px-4 pb-16 pt-8 text-center md:pb-28 md:pt-11">
        <h2 className="mb-7 text-lg font-normal text-[#3c3c3c] md:mb-[68px] md:text-[22px]">
          Мы обучаем по специальностям:
        </h2>
        <div className="grid grid-cols-2 gap-y-7 md:grid-cols-3 md:gap-y-10 lg:grid-cols-6 lg:gap-y-0">
          {SPECIALTIES.map(({ name, icon: Icon, to }) => {
            const content = (
              <>
                <span className={`${CIRCLE} bg-[#f9f7f8] text-accent`}>
                  <Icon className="h-[38px] w-[38px] md:h-12 md:w-12" />
                </span>
                {name}
              </>
            );
            return to ? (
              <Link key={name} to={to} className={`${ITEM} hover:text-accent`}>
                {content}
              </Link>
            ) : (
              <div key={name} className={ITEM}>
                {content}
              </div>
            );
          })}
          <Link to="/page/applicants/professions" className={`${ITEM} hover:text-accent`}>
            <span className={`${CIRCLE} bg-accent text-white`}>
              <ArrowRight className="h-[38px] w-[38px] md:h-12 md:w-12" />
            </span>
            Все программы
          </Link>
        </div>
      </section>

      {/* Обратная связь */}
      <section className="bg-[#f9f7f8] py-9">
        <div className="wide">
          <h2 className="old-title mb-5">Обратная связь</h2>
          <div className="grid gap-11 px-4 md:grid-cols-2">
            <FeedbackForm />
            <iframe
              title="Колледж на карте"
              loading="lazy"
              src={`https://yandex.ru/map-widget/v1/?mode=search&z=17&text=${encodeURIComponent(site.address)}`}
              className="h-full min-h-[208px] w-full shadow-lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

/**
 * Запасной вариант, пока в админке нет ни одного активного слайда
 * (или API недоступен): прежние статичные баннеры.
 */
function StaticBanner() {
  return (
    <div className="md:pb-10">
      <picture>
        <source media="(min-width: 768px)" srcSet={img('slider.png')} />
        <img src={img('mb_slider_1.png')} alt="Меры поддержки участников СВО и членов их семей" className="mx-auto w-full max-w-[1620px]" />
      </picture>
      <img src={img('mb_slider_2.png')} alt="Сервисы поддержки для участников СВО" className="w-full md:hidden" />
    </div>
  );
}

function FeedbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errMsg, setErrMsg] = useState('');

  const isValid = () => {
    if (!name.trim()) { setErrMsg('Поле Имя не заполнено'); return false; }
    if (!email.trim()) { setErrMsg('Поле E-mail не заполнено'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErrMsg('Некорректный E-mail'); return false; }
    if (!message.trim()) { setErrMsg('Поле Сообщение не заполнено'); return false; }
    setErrMsg('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValid()) return;
    setStatus('sending');
    try {
      await feedbackApi.send(email, name, message);
      setStatus('ok');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrMsg('Не удалось отправить сообщение. Попробуйте позже.');
    }
  };

  const field = 'mb-2 block w-full rounded border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent';

  return (
    <form onSubmit={handleSubmit} noValidate className="text-center">
      <input type="text" placeholder="Ваше имя" aria-label="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      <input type="email" placeholder="Ваш e-mail" aria-label="Ваш e-mail" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
      <textarea placeholder="Сообщение" aria-label="Сообщение" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
      {errMsg && <div role="alert" className="mb-2 text-sm text-danger">{errMsg}</div>}
      {status === 'ok' && <div role="status" className="mb-2 text-sm text-green-800">Сообщение отправлено. Спасибо!</div>}
      <button type="submit" disabled={status === 'sending'} className="blue-btn mt-2">
        {status === 'sending' ? 'Отправка…' : 'Отправить'}
      </button>
    </form>
  );
}
