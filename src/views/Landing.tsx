import { Link } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { useNewsLanding, useProgramLanding, convertDate } from '@/hooks/useApi';
import { mediaUrl, feedbackApi } from '@/services/api';

// TODO: впишите настоящие график работы и сроки приёма
const ADMISSION_HOURS = '[ГРАФИК РАБОТЫ]';
const ADMISSION_DATES = '[СРОКИ ПРИЁМА]';
// TODO: проверьте, куда должна вести ссылка «Перейти к сервисам»
const SUPPORT_LINK = '/page/students/support';

// Примеры из макета: видны только при `npm run dev`, когда бэкенд не отвечает
const DEMO_PROGRAMS = [
  'Мастер отделочных строительных и декоративных работ',
  'Сетевое и системное администрирование',
  'Электромонтажник по силовым сетям и электрооборудованию',
  'Дошкольное образование',
  'Поварское и кондитерское дело',
];
const DEMO_NEWS = [
  'Конкурс профмастерства по специальности «Сварочное производство»',
  'Про нулевой баланс отходов слышали? Рассказываем...',
  'Родители оценили работу секции по баскетболу',
  'Фестиваль-конкурс продолжается: студенты познакомились с искусством заваривания чая',
];

const PROGRAM_CARD = 'box flex items-center px-6 py-6 text-base font-semibold leading-6 no-underline transition-shadow hover:shadow-md';

export function Landing() {
  const { data: news, isPending: newsPending } = useNewsLanding();
  const { data: programs, isPending: programsPending } = useProgramLanding();

  const programCards = programs?.length
    ? programs.slice(0, 5).map((p) => ({ key: p.id, name: p.name, to: `/programs/${p.id}` }))
    : import.meta.env.DEV && !programsPending
      ? DEMO_PROGRAMS.map((name, i) => ({ key: i, name, to: '/page/applicants/professions' }))
      : [];

  const newsCards = news?.length
    ? news.slice(0, 4).map((n) => ({
        key: n.id, title: n.title, to: `/news/${n.id}`, image: mediaUrl(n.image), date: convertDate(n.created_at),
      }))
    : import.meta.env.DEV && !newsPending
      ? DEMO_NEWS.map((title, i) => ({ key: i, title, to: '/news', image: '', date: '[ДАТА]' }))
      : [];

  return (
    <main>
      {/* Поступающим */}
      <section className="mod-inner grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,456px)] md:pt-14">
        <div>
          <div className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-muted">Поступающим</div>
          <h1 className="max-w-[560px] text-[2.25rem] font-bold leading-[1.1] md:text-[2.875rem]">
            Выбери профессию в Кудымкаре
          </h1>
          <p className="mt-4 max-w-[520px] text-lg leading-[27px] text-ink-muted">
            Специальности и профессии, сроки приёма и список документов собраны в одном разделе.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/page/applicants/admission" className="cta-fill">Правила приёма</Link>
            <Link to="/page/applicants/professions" className="cta-line">Все специальности</Link>
          </div>
        </div>
        <div className="box p-7 text-[0.9375rem] leading-[1.5] text-ink-muted">
          <h2 className="mb-3 text-base text-ink">Приёмная комиссия</h2>
          <p>Телефон: +7 342 604 11 08</p>
          <p>Адрес: ул. Плеханова, 24</p>
          <p>{ADMISSION_HOURS}</p>
          <p>{ADMISSION_DATES}</p>
        </div>
      </section>

      {/* Меры поддержки */}
      <section className="bg-band">
        <div className="mod-inner flex flex-wrap items-center justify-between gap-3 py-4 text-[0.9375rem]">
          <div><b className="font-semibold">Меры поддержки</b> участников СВО и членов их семей</div>
          <Link to={SUPPORT_LINK} className="font-semibold text-primary no-underline hover:underline">
            Перейти к сервисам →
          </Link>
        </div>
      </section>

      {/* Специальности */}
      <section className="mod-inner pt-16">
        <h2 className="h-section">Специальности и профессии</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programsPending
            ? Array.from({ length: 5 }, (_, i) => <div key={i} className="skeleton h-[98px]" />)
            : programCards.map((p) => (
                <Link key={p.key} to={p.to} className={`${PROGRAM_CARD} text-ink`}>{p.name}</Link>
              ))}
          <Link to="/page/applicants/professions" className={`${PROGRAM_CARD} min-h-[74px] !bg-primary text-white`}>
            Все программы →
          </Link>
        </div>
      </section>

      {/* Новости */}
      <section className="mod-inner pt-20">
        <h2 className="h-section">Новости</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newsPending && Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-[290px]" />)}
          {newsCards.map((n) => (
            <Link key={n.key} to={n.to} className="box block overflow-hidden text-ink no-underline transition-shadow hover:shadow-md">
              <div className="flex h-[140px] items-center justify-center bg-photo text-[0.8125rem] text-ink-muted">
                {n.image ? <img src={n.image} alt="" className="h-full w-full object-cover" /> : 'фото'}
              </div>
              <div className="p-4">
                <div className="text-xs text-ink-muted">{n.date}</div>
                <h3 className="mt-1 line-clamp-4 text-base font-semibold leading-6 text-ink">{n.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        {!newsPending && newsCards.length === 0 && <p className="text-ink-muted">Новости пока недоступны.</p>}
        <Link to="/news" className="cta-line mt-6">Все новости</Link>
      </section>

      {/* Обратная связь */}
      <section className="mod-inner pb-16 pt-20">
        <h2 className="h-section">Обратная связь</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <FeedbackForm />
          <CollegeMap />
        </div>
      </section>
    </main>
  );
}

function CollegeMap() {
  const [shown, setShown] = useState(false);
  const box = 'min-h-[320px] w-full overflow-hidden rounded-[10px] border border-line bg-photo';

  if (shown) {
    return (
      <iframe
        title="Колледж на карте"
        src={`https://yandex.ru/map-widget/v1/?mode=search&z=16&text=${encodeURIComponent('Кудымкар, улица Плеханова, 24')}`}
        className={`${box} h-full`}
      />
    );
  }
  return (
    <button type="button" onClick={() => setShown(true)} className={`${box} p-4 text-[0.8125rem] text-ink-muted`}>
      Карта: ул. Плеханова, 24 (загрузка по клику)
    </button>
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

  return (
    <form onSubmit={handleSubmit} noValidate className="box p-6 text-sm font-semibold">
      <label className="block">
        Ваше имя
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="field" />
      </label>
      <label className="mt-4 block">
        E-mail
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
      </label>
      <label className="mt-4 block">
        Сообщение
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="field" />
      </label>
      {errMsg && <div role="alert" className="mt-3 text-danger-dark">{errMsg}</div>}
      {status === 'ok' && <div role="status" className="mt-3 text-green-800">Сообщение отправлено. Спасибо!</div>}
      <button type="submit" disabled={status === 'sending'} className="cta-fill mt-4">
        {status === 'sending' ? 'Отправка…' : 'Отправить'}
      </button>
    </form>
  );
}
