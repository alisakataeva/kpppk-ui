import type {
  SliderListResponse,
  NewsPaginationResponse,
  NewsListResponse,
  NewsDetailResponse,
  ProgramListResponse,
  ProgramDetailResponse,
  PageGroupResponse,
  PageDetailResponse,
  SearchResponse,
  FeedbackResponse,
  SettingListResponse,
  MenuResponse,
} from '@/types';

/*------------------------------------------------------------------
  Базовый путь API. Фронтенд и бэкенд раздаются одним Django-сайтом,
  поэтому используем относительный путь /api (same-origin). В режиме
  разработки (Vite dev server) запросы идут на http://localhost:5173,
  бэкенд — на отдельном порту; при необходимости раскомментируйте
  строку ниже и укажите адрес бэкенда.
------------------------------------------------------------------*/
const API_BASE = import.meta.env.VITE_API_BASE ?? '/api';

type Json = Record<string, unknown> | Array<unknown> | string | number | boolean | null;

async function request<T>(path: string, body?: Json): Promise<T> {
  const headers: HeadersInit = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  // CSRF-токен Django читается из cookie (csrftoken). Отправляем заголовок
  // X-CSRFToken, чтобы CsrfViewMiddleware не отвергал POST-запросы.
  const csrfToken = document.cookie
    .split('; ')
    .find((row) => row.startsWith('csrftoken='))
    ?.split('=')[1];
  if (csrfToken) {
    headers['X-CSRFToken'] = csrfToken;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers,
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    throw new Error(`API ${path} responded ${res.status}`);
  }

  return (await res.json()) as T;
}

/*------------------------------------------------------------------
  Новости
------------------------------------------------------------------*/
export const newsApi = {
  list: () => request<NewsListResponse>('/news/list'),
  landing: () => request<NewsListResponse>('/news/landing-list'),
  detail: (id: number) => request<NewsDetailResponse>('/news/detail', { news_id: id }),
  pagination: (page: number) => request<NewsPaginationResponse>('/news/pagination', { page }),
};

/*------------------------------------------------------------------
  Образовательные программы
------------------------------------------------------------------*/
export const programApi = {
  list: () => request<ProgramListResponse>('/program/list'),
  landing: () => request<ProgramListResponse>('/program/landing-list'),
  detail: (id: number) => request<ProgramDetailResponse>('/program/detail', { program_id: id }),
};

/*------------------------------------------------------------------
  Страницы (группы страниц / сайд-меню)
------------------------------------------------------------------*/
export const pageApi = {
  group: (group: string) => request<PageGroupResponse>('/page-group/list', { group }),
  detail: (code: string) => request<PageDetailResponse>('/page/detail', { code }),
};

/*------------------------------------------------------------------
  Поиск
------------------------------------------------------------------*/
export const searchApi = {
  pages: (query: string) => request<SearchResponse>('/search', { searchstr: query }),
};

/*------------------------------------------------------------------
  Обратная связь
------------------------------------------------------------------*/
export const feedbackApi = {
  send: (email: string, name: string, message: string) =>
    request<FeedbackResponse>('/send-feedback-email', { email, name, message }),
};

/*------------------------------------------------------------------
  Слайдер главной страницы (POST /api/slider)
------------------------------------------------------------------*/
export const sliderApi = {
  list: () => request<SliderListResponse>('/slider'),
};

/*------------------------------------------------------------------
  Настройки сайта: название, адрес, телефон, почта (POST /api/settings)
------------------------------------------------------------------*/
export const settingsApi = {
  list: () => request<SettingListResponse>('/settings'),
};

/*------------------------------------------------------------------
  Главное меню (POST /api/menu)
------------------------------------------------------------------*/
export const menuApi = {
  list: () => request<MenuResponse>('/menu'),
};

/*------------------------------------------------------------------
  Вспомогательно: absolue URL для картинок, загруженных через
  Django ImageField/FileField (MEDIA_URL = /media/).
------------------------------------------------------------------*/
export function mediaUrl(path?: string | null): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${path.startsWith('/') ? '' : '/'}${path}`;
}
