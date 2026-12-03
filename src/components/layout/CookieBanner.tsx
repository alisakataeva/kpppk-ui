import { useEffect, useState } from 'react';

const TEXT =
  'Мы используем файлы cookie для улучшения работы сайта. Используя сайт, вы соглашаетесь на обработку персональных данных при помощи cookie-файлов.';

export function CookieBanner() {
  const [consentGiven, setConsentGiven] = useState<boolean | null>(null);

  useEffect(() => {
    setConsentGiven(localStorage.getItem('cookie_consent') === 'given');
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'given');
    setConsentGiven(true);
  };

  if (consentGiven) return null;

  return (
    <div className="cookie-banner fixed bottom-0 left-0 right-0 z-50 bg-[#ffe0e0] px-4 py-2.5 text-black">
      <div className="wide flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="cookie-text text-xs font-bold">{TEXT}</div>
        <button type="button" onClick={acceptCookies} className="self-start rounded bg-white px-5 py-1 text-xs md:self-center">
          OK
        </button>
      </div>
    </div>
  );
}
