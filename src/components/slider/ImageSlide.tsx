import { mediaUrl } from '@/services/api';
import type { Slider } from '@/types';
import { SlideLink } from './SlideLink';

interface Props {
  slide: Slider;
  /** Первый слайд грузим сразу, остальные лениво */
  priority?: boolean;
}

/**
 * Слайд-картинка. Блок всегда имеет фиксированные пропорции (см. HeroSlider),
 * поэтому картинка заполняет его через object-cover и высота слайдера не прыгает.
 *
 * Если для телефона отдельной картинки нет, широкую картинку показываем целиком
 * (object-contain) на размытом фоне из неё же, чтобы её не обрезало по краям.
 */
export function ImageSlide({ slide, priority }: Props) {
  const desktop = mediaUrl(slide.image_desktop);
  const mobile = mediaUrl(slide.image_mobile);
  const main = desktop || mobile;
  const alt = slide.title || 'Баннер';

  const picture = (
    <div className="relative h-full w-full overflow-hidden bg-primary">
      {!mobile && (
        <img
          src={main}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl md:hidden"
        />
      )}
      <picture className="block h-full w-full">
        {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
        <img
          src={main}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          className={`relative h-full w-full ${mobile ? 'object-cover' : 'object-contain md:object-cover'}`}
        />
      </picture>
    </div>
  );

  if (!slide.url) return picture;
  return (
    <SlideLink url={slide.url} className="block h-full w-full" label={alt}>
      {picture}
    </SlideLink>
  );
}
