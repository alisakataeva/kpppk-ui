import { mediaUrl } from '@/services/api';
import type { SlideTheme, Slider } from '@/types';
import { SlideLink } from './SlideLink';

const THEMES: Record<SlideTheme, { bg: string; text: string; overlay: string; button: string }> = {
  blue: {
    bg: 'bg-gradient-to-br from-primary to-primary-light',
    text: 'text-white',
    overlay: 'bg-primary/70',
    button: 'bg-white text-primary hover:bg-white/90',
  },
  dark: {
    bg: 'bg-gradient-to-br from-gray-900 to-gray-700',
    text: 'text-white',
    overlay: 'bg-black/60',
    button: 'bg-white text-gray-900 hover:bg-white/90',
  },
  light: {
    bg: 'bg-[#f9f7f8]',
    text: 'text-primary',
    overlay: 'bg-white/75',
    button: 'bg-accent text-white hover:bg-accent-dark',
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

      <div className="wide relative py-6 pb-12 md:px-24 md:py-8">
        <h2 className="max-w-[860px] text-2xl font-bold leading-tight md:text-4xl">{slide.title}</h2>
        {slide.text && (
          <p className="mt-3 max-w-[760px] whitespace-pre-line text-sm leading-relaxed opacity-90 md:text-lg">
            {slide.text}
          </p>
        )}
        {hasButton && (
          <SlideLink
            url={slide.url}
            className={`mt-5 inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-bold no-underline ${theme.button}`}
          >
            {slide.button_text}
          </SlideLink>
        )}
      </div>
    </div>
  );
}
