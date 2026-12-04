import { mediaUrl } from '@/services/api';
import type { SlideTheme, Slider } from '@/types';
import { SlideLink } from './SlideLink';

const THEMES: Record<SlideTheme, { bg: string; text: string; overlay: string; button: string; circle: string }> = {
  blue: {
    bg: 'bg-gradient-to-br from-primary to-primary-light',
    text: 'text-white',
    overlay: 'bg-primary/70',
    button: 'bg-white text-primary hover:bg-white/90',
    circle: 'bg-white/[0.07]',
  },
  dark: {
    bg: 'bg-gradient-to-br from-gray-900 to-gray-700',
    text: 'text-white',
    overlay: 'bg-black/60',
    button: 'bg-white text-gray-900 hover:bg-white/90',
    circle: 'bg-white/[0.07]',
  },
  light: {
    bg: 'bg-[#f9f7f8]',
    text: 'text-primary',
    overlay: 'bg-white/75',
    button: 'bg-accent text-white hover:bg-accent-dark',
    circle: 'bg-primary/[0.06]',
  },
};

/**
 * Текстовый слайд: заголовок, текст и необязательная кнопка на цветном фоне.
 * Если загружена картинка, она становится фоном под полупрозрачной подложкой цвета темы.
 */
export function TextSlide({ slide }: { slide: Slider }) {
  const theme = THEMES[slide.theme] ?? THEMES.blue;
  const desktop = mediaUrl(slide.image_desktop);
  const mobile = mediaUrl(slide.image_mobile);
  const bg = desktop || mobile;
  const hasButton = Boolean(slide.url && slide.button_text);

  return (
    <div className={`relative flex h-full w-full items-center overflow-hidden ${theme.bg} ${theme.text}`}>
      {bg && (
        <>
          <picture className="absolute inset-0 block">
            {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
            <img src={bg} alt="" className="h-full w-full object-cover" draggable={false} />
          </picture>
          <div className={`absolute inset-0 ${theme.overlay}`} />
        </>
      )}

      {/* Декоративные круги */}
      <div
        aria-hidden="true"
        className={`absolute -right-[50px] -top-10 h-[180px] w-[180px] rounded-full md:right-[120px] md:-top-40 md:h-[520px] md:w-[520px] ${theme.circle}`}
      />
      <div
        aria-hidden="true"
        className={`absolute -bottom-[130px] -right-[60px] hidden h-[300px] w-[300px] rounded-full md:block ${theme.circle}`}
      />

      <div className="wide relative px-5 py-5 pb-10 md:px-24 md:py-8 md:pb-12">
        {/* text-inherit: иначе общий стиль h1-h6 красит заголовок в text-primary */}
        <h2 className="line-clamp-2 max-w-[860px] text-2xl font-bold leading-tight text-inherit md:text-4xl">
          {slide.title}
        </h2>
        {slide.text && (
          <p className="mt-2.5 line-clamp-3 max-w-[760px] whitespace-pre-line text-sm leading-relaxed opacity-90 md:mt-3.5 md:line-clamp-4 md:text-lg">
            {slide.text}
          </p>
        )}
        {hasButton && (
          <SlideLink
            url={slide.url}
            className={`mt-3.5 inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-bold no-underline md:mt-5 ${theme.button}`}
          >
            {slide.button_text}
          </SlideLink>
        )}
      </div>
    </div>
  );
}
