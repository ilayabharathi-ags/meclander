import type { CSSProperties } from 'react';
import { sitePath } from '@/lib/site-path';

export interface TechSpriteIconProps {
  id: string;
  viewBox?: string;
  size?: string | number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean;
}

const SPRITE_HREF = sitePath('/icons/mec-tech-sprite.svg');

export function TechSpriteIcon({
  id,
  viewBox = '0 0 24 24',
  size = '1em',
  color,
  className,
  style,
  'aria-hidden': ariaHidden = true,
}: TechSpriteIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0"
      className={className}
      style={color ? { color, ...style } : style}
      aria-hidden={ariaHidden}
    >
      <use href={`${SPRITE_HREF}#${id}`} />
    </svg>
  );
}
