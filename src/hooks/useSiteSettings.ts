import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '@/services/api';

/*------------------------------------------------------------------
  Основные данные колледжа из Django-админки («Настройки»):
  название (шапка и подвал), адрес, телефон, почта.

  Значения ищутся по коду настройки. Пока данные не загрузились, а также
  если настройки с таким кодом нет, показывается значение по умолчанию
  (то, что раньше было вписано в код), так что сайт не «мигает» пустыми
  местами и работает даже на базе без настроек.
------------------------------------------------------------------*/
export const SITE_DEFAULTS = {
  header_name: 'Коми-Пермяцкий профессионально-педагогический колледж',
  header_subtitle: 'Ордена знак Почета',
  footer_name: 'Коми-Пермяцкий профессионально-педагогический колледж',
  address: '619000 Пермский край, г. Кудымкар, ул. Плеханова, 24',
  phone: '+7 342 604 11 08',
  email: 'kudkpppk@kudkpppk.permkrai.ru',
} as const;

type SettingCode = keyof typeof SITE_DEFAULTS;

export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ['settings'],
    queryFn: () => settingsApi.list(),
    select: (res) =>
      Object.fromEntries((res.setting_list ?? []).map((s) => [s.code, s.value])) as Record<string, string>,
  });

  const get = (code: SettingCode) => data?.[code]?.trim() || SITE_DEFAULTS[code];

  const phone = get('phone');
  const email = get('email');

  return {
    headerName: get('header_name'),
    headerSubtitle: get('header_subtitle'),
    footerName: get('footer_name'),
    address: get('address'),
    phone,
    email,
    // для ссылок tel: оставляем только цифры и ведущий «+»
    phoneHref: `tel:${phone.replace(/(?!^\+)[^\d]/g, '')}`,
    emailHref: `mailto:${email}`,
  };
}
