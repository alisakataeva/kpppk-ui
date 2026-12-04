import * as React from 'react';
import { cn } from '@/lib/utils';

export interface LoaderProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  text?: string;
  /** Классы обёртки (например, чтобы убрать верхний отступ) */
  wrapperClassName?: string;
}

/**
 * Спиннер: бледное кольцо и яркая дуга. Вращается весь <svg> (вокруг своего центра),
 * а не отдельный path: у вложенных SVG-элементов центр вращения по умолчанию в левом верхнем углу,
 * из-за чего дуга «уезжала» и обрезалась.
 */
export function Loader({ size = 40, text = 'Загрузка…', className, wrapperClassName, ...props }: LoaderProps) {
  return (
    <div className={cn('flex w-full flex-col items-center justify-center pt-24', wrapperClassName)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="status"
        aria-label={text}
        className={cn('shrink-0 animate-spin text-primary', className)}
        {...props}
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <p className="mt-4 text-sm text-gray-500">{text}</p>
    </div>
  );
}
