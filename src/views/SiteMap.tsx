import { Link } from 'react-router-dom';
import { useMainMenu } from '@/hooks/useMainMenu';
import { MenuAnchor } from '@/components/layout/MenuAnchor';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import type { MenuSection } from '@/types';

const LINK =
  'sitemap-link block px-3 py-2 text-sm font-museo text-primary rounded-lg hover:bg-accent hover:text-white transition-colors no-underline';

function renderSection(section: MenuSection) {
  return (
    <div key={section.id} className="sitemap-block mb-8">
      <div className="sitemap-header font-museo font-bold text-primary text-lg mb-3">
        {section.title}
      </div>
      <div className="space-y-1">
        {section.columns.flat().map((link) => (
          <div key={link.id} className="sitemap-link-wrapper">
            <MenuAnchor to={link.url} className={LINK}>
              {link.title}
            </MenuAnchor>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SiteMap() {
  const { headerName: SITE_TITLE } = useSiteSettings();

  const menu = useMainMenu();
  const sections = menu.filter((m) => m.columns.length > 0);

  return (
    <div className="sitemap-page">
      <div className="breadcrumbs-outer">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span className="breadcrumbs-divider">/</span>
          <span className="breadcrumbs-current">Карта сайта</span>
        </div>
      </div>

      <div className="mod-inner mx-auto px-4 max-w-7xl py-4">
        <div className="sitemap">
          {/* Left column: main sections */}
          <div className="sitemap-column">
            <div className="sitemap-block mb-8">
              <Link to="/" className="sitemap-header-link block px-4 py-3 rounded-lg bg-primary text-white font-museo font-bold text-base no-underline">
                {SITE_TITLE}
              </Link>
            </div>
            <div className="sitemap-block mb-8">
              <Link to="/news" className="sitemap-header-link block px-4 py-3 rounded-lg bg-accent text-white font-museo font-bold text-base no-underline">
                Новости
              </Link>
            </div>
          </div>

          {/* Middle and right columns: sections of the main menu */}
          <div className="sitemap-column">
            {sections.filter((m) => m.sitemap_column === 2).map(renderSection)}
          </div>

          <div className="sitemap-column">
            {sections.filter((m) => m.sitemap_column !== 2).map(renderSection)}
            <div className="sitemap-block mb-8">
              <div className="sitemap-header font-museo font-bold text-primary text-lg mb-3">
                Прочие разделы
              </div>
              <div className="space-y-1">
                {menu.filter((m) => m.columns.length === 0).map((m) => (
                  <MenuAnchor key={m.id} to={m.url} className={LINK}>
                    {m.title}
                  </MenuAnchor>
                ))}
                <Link to="/schedule" className={LINK}>
                  Расписание занятий
                </Link>
                <Link to="/search" className={LINK}>
                  Поиск
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
