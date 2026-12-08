import { usePage } from '@/hooks/useApi';
import { Loader } from '@/components/ui/Loader';
import { NotFound } from '@/components/common/NotFound';

interface ContentPageProps {
  /** Код страницы в Django-админке (Страницы → «Код страницы») */
  code: string;
  className?: string;
}

/**
 * Страница, чьё HTML-содержимое хранится в БД и правится в Django-админке.
 * Стили разметки — в index.css (блок .cms-page), поэтому в админке
 * достаточно писать обычный HTML без Tailwind-классов.
 */
export function ContentPage({ code, className = '' }: ContentPageProps) {
  const { data: page, isPending, isError } = usePage(code);

  if (isPending) return <Loader size={40} text="Загрузка страницы…" />;
  if (isError || !page || !page.content) return <NotFound />;

  return (
    <div className={`${className} py-12`}>
      <div className="mod-inner mx-auto px-4 max-w-3xl">
        <div className="cms-page" dangerouslySetInnerHTML={{ __html: page.content }} />
      </div>
    </div>
  );
}
