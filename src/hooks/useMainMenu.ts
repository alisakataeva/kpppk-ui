import { useQuery } from '@tanstack/react-query';
import { menuApi } from '@/services/api';
import { MAIN_MENU } from '@/data/mainMenu';
import type { MenuSection } from '@/types';

/*------------------------------------------------------------------
  Главное меню из Django-админки («Главное меню»).
  Если API недоступен или меню в базе пустое, показывается меню из
  src/data/mainMenu.ts, чтобы сайт не остался без навигации.
------------------------------------------------------------------*/
const FALLBACK: MenuSection[] = MAIN_MENU.map((top, i) => ({
  id: -(i + 1),
  title: top.title,
  url: top.href ?? '',
  sitemap_column: top.key === 'common_info' ? 2 : 3,
  columns: top.sublinks
    .filter((col) => col.length > 0)
    .map((col, c) =>
      col.map((s, j) => ({ id: -((i + 1) * 1000 + c * 100 + j), title: s.title, url: s.url }))
    ),
}));

export function useMainMenu(): MenuSection[] {
  const { data, isPending } = useQuery({
    queryKey: ['menu'],
    queryFn: () => menuApi.list(),
    select: (res) => res.menu_list,
  });

  // пока грузится, ничего не показываем, чтобы старое меню не мелькало перед новым
  if (isPending) return [];
  return data?.length ? data : FALLBACK;
}
