import { useParams, Link } from 'react-router-dom';
import { usePageGroup } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { NotFound } from '@/components/common/NotFound';
import { SideMenuDesktop } from '@/components/layout/SideMenuDesktop';
import type { SideMenuItem } from '@/types';

export function CommonInfoPage() {
  const { page_group, page_code } = useParams();

  const { data: menu, isPending, isError } = usePageGroup(page_group);

  if (isError) return <NotFound />;
  if (isPending) return <Loader size={40} text="Загрузка страницы…" />;

  const currentPage = (menu ?? []).find(
    (p) => p.url === `/page/${page_group ?? ''}/${page_code ?? ''}`
  );
  const groupName =
    currentPage?.group_name ?? (page_group ?? '').replace(/-/g, ' ');

  if (!currentPage || !currentPage.content) return <NotFound />;

  return (
    <div className="common-info-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">{groupName} — {currentPage.title}</span>
        </div>
      </div>

      <div className="page-wrapper bg-[#f9f7f8] py-6 md:py-8">
        <div className="mod-inner">
          {/* На узких экранах разделы сворачиваются в список */}
          <details key={currentPage.url} className="mb-4 rounded-xl border border-gray-border bg-white lg:hidden">
            <summary className="cursor-pointer px-4 py-3 font-bold">Разделы: {groupName}</summary>
            <nav className="border-t border-gray-border p-2">
              {(menu ?? []).map((p) => (
                <Link key={p.url} to={p.url} className="block rounded-lg px-3 py-2 text-sm text-gray-700">
                  {p.title}
                </Link>
              ))}
            </nav>
          </details>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <aside className="hidden rounded-2xl bg-white p-2 shadow-sm lg:col-span-3 lg:block">
              <SideMenuDesktop navlinks={menu as unknown as SideMenuItem[]} />
            </aside>
            <article className="min-w-0 rounded-2xl bg-white p-5 shadow-sm md:p-8 lg:col-span-9">
              <h1 className="mb-6 text-2xl md:text-3xl">{currentPage.title}</h1>
              <div className="page cms !mb-0" dangerouslySetInnerHTML={{ __html: currentPage.content }} />
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
