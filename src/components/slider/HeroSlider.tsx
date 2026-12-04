import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Slider } from '@/types';
import { ImageSlide } from './ImageSlide';
import { TextSlide } from './TextSlide';

/**
 * Единые пропорции для всех слайдов: на телефоне 5:3 (картинка 1000×600),
 * на ПК 1920:400. Если текст в текстовом слайде не помещается, слайд растёт по высоте.
 */
export const SLIDE_ASPECT = 'aspect-[5/3] md:aspect-[1920/400]';

const AUTOPLAY_DELAY = 6000;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function HeroSlider({ slides }: { slides: Slider[] }) {
  const multiple = slides.length > 1;
  const [viewportRef, embla] = useEmblaCarousel(
    { loop: multiple, watchDrag: multiple },
    multiple && !prefersReducedMotion()
      ? [Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: false, stopOnMouseEnter: true })]
      : [],
  );
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on('select', onSelect).on('reInit', onSelect);
    return () => {
      embla.off('select', onSelect).off('reInit', onSelect);
    };
  }, [embla]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    // Слайдер на всю ширину экрана; на очень широких мониторах по бокам продолжается тёмно-синий фон
    <div className="bg-primary">
    <div
      className="relative mx-auto w-full max-w-[2400px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Главные новости"
    >
      <div className="overflow-hidden" ref={viewportRef}>
        <div className="flex items-stretch">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className={`min-w-0 shrink-0 grow-0 basis-full ${SLIDE_ASPECT}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} из ${slides.length}`}
            >
              {slide.kind === 'text' ? <TextSlide slide={slide} /> : <ImageSlide slide={slide} priority={i === 0} />}
            </div>
          ))}
        </div>
      </div>

      {multiple && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Предыдущий слайд"
            className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-primary shadow hover:bg-white md:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Следующий слайд"
            className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-primary shadow hover:bg-white md:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 backdrop-blur-sm md:bottom-4">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Слайд ${i + 1}`}
                aria-current={i === selected}
                className="flex h-5 w-5 items-center justify-center"
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full border border-white/70 shadow transition-colors ${
                    i === selected ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
    </div>
  );
}
