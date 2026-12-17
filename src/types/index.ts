export interface News {
  id: number;
  title: string;
  text: string;
  html?: string;
  image: string;
  created_at: string;
}

export interface Program {
  id: number;
  code: string;
  name: string;
  description: string;
  image: string;
  created_at: string;
}

export interface Page {
  id: number;
  code: string;
  group: string;
  group_name?: string;
  url: string;
  title: string;
  content: string;
  order: number;
}

export interface Event {
  id: number;
  title: string;
  text: string;
  date: string;
  time: string;
}

export type SlideKind = 'image' | 'text';
export type SlideTheme = 'blue' | 'dark' | 'light';

export interface Slider {
  id: number;
  kind: SlideKind;
  image_desktop: string | null;
  image_mobile: string | null;
  title: string;
  text: string;
  button_text: string;
  theme: SlideTheme;
  url: string;
  order: number;
  is_active: boolean;
}

export interface FileItem {
  category?: string;
  code: string;
  name: string;
  file: string;
}

export interface SiteSetting {
  code: string;
  name: string;
  value: string;
}

export interface AppLink {
  url: string;
  title: string;
}

export interface SideMenuItem {
  group: string;
  group_name?: string;
  code: string;
  url: string;
  href?: string;
  title: string;
  order: number;
  content?: string;
}

export type SideMenu = Record<string, SideMenuItem[]>;

// --- API response envelopes (Django Ninja returns { code, message, ...data }) ---

export interface BaseApiResponse {
  code: string;
  message: string;
}

export interface NewsPaginationData {
  current_page: number;
  num_pages: number;
  news_list: News[];
}

export interface NewsPaginationResponse extends BaseApiResponse {
  news_pagination: NewsPaginationData;
}

export interface NewsListResponse extends BaseApiResponse {
  news_list: News[];
}

export interface NewsDetailResponse extends BaseApiResponse {
  news_detail: News;
}

export interface SliderListResponse extends BaseApiResponse {
  slider_list: Slider[] | null;
}

export interface ProgramListResponse extends BaseApiResponse {
  program_list: Program[];
}

export interface ProgramDetailResponse extends BaseApiResponse {
  program_detail: Program;
}

export interface PageGroupResponse extends BaseApiResponse {
  page_list: Page[];
}

export interface PageDetailResponse extends BaseApiResponse {
  page_detail: Page | null;
}

export interface SearchResponse extends BaseApiResponse {
  page_list: Page[];
}

export interface FeedbackResponse extends BaseApiResponse {}

export interface SettingListResponse extends BaseApiResponse {
  setting_list: SiteSetting[] | null;
}

export interface MenuSubLink {
  id: number;
  title: string;
  url: string;
}

export interface MenuSection {
  id: number;
  title: string;
  url: string;
  sitemap_column: number;
  columns: MenuSubLink[][];
}

export interface MenuResponse extends BaseApiResponse {
  menu_list: MenuSection[];
}
