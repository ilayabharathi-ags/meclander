'use client';

import React, {
  useState,
  useRef,
  useCallback,
  CSSProperties,
  ReactNode,
  MouseEvent,
} from 'react';

export type ColorFillOrigin =
  | 'mouse'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left'
  | 'top-right'
  | 'center';

export type ColorFillTrigger = 'hover' | 'click' | 'manual';

export interface ColorFillCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  title?: string;
  description?: string;
  icon?: ReactNode;
  baseColor?: string;
  fillColor?: string;
  textColor?: string;
  fillTextColor?: string;
  secondaryTextColor?: string;
  fillSecondaryTextColor?: string;
  borderColor?: string;
  fillBorderColor?: string;
  glowColor?: string;
  glow?: boolean;
  duration?: number;
  easing?: string;
  origin?: ColorFillOrigin;
  lift?: number;
  trigger?: ColorFillTrigger;
  isFilled?: boolean;
  onFillChange?: (filled: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * Returns the CSS radial clip-path origin percentage for named non-pointer card corners or center.
 */
function getStaticOrigin(origin: ColorFillOrigin): string {
  switch (origin) {
    case 'bottom-left':
      return '0% 100%';
    case 'bottom-right':
      return '100% 100%';
    case 'top-left':
      return '0% 0%';
    case 'top-right':
      return '100% 0%';
    case 'center':
      return '50% 50%';
    default:
      return '0% 100%';
  }
}

/**
 * Interactive card featuring a radial clip-path color flood transition and contrasting text adaptation.
 */
export const ColorFillCard: React.FC<ColorFillCardProps> = ({
  children,
  title,
  description,
  icon,
  baseColor = '#080808',
  fillColor = '#ffffff',
  textColor = '#ffffff',
  fillTextColor = '#000000',
  secondaryTextColor = '#a1a1aa',
  fillSecondaryTextColor = '#18181b',
  borderColor = 'rgba(255, 255, 255, 0.12)',
  fillBorderColor = 'transparent',
  glowColor = 'transparent',
  glow = false,
  duration = 2200,
  easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
  origin = 'bottom-left',
  lift = -4,
  trigger = 'hover',
  isFilled: controlledFilled,
  onFillChange,
  className = '',
  style = {},
  onMouseEnter,
  onMouseMove,
  onMouseLeave,
  onClick,
  onFocus,
  onBlur,
  ...restProps
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [internalFilled, setInternalFilled] = useState<boolean>(false);
  const [mouseOrigin, setMouseOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 100 });

  const isFilled = controlledFilled !== undefined ? controlledFilled : internalFilled;

  const resolveOrigin = useCallback(
    (e?: MouseEvent<HTMLElement>): string => {
      if (origin === 'mouse' && cardRef.current && e) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
        const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
        setMouseOrigin({ x, y });
        return `${x}% ${y}%`;
      }

      return getStaticOrigin(origin);
    },
    [origin]
  );

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    if (origin === 'mouse') resolveOrigin(e);
    if (trigger === 'hover') {
      setInternalFilled(true);
      onFillChange?.(true);
    }
    onMouseEnter?.(e);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (origin === 'mouse' && !isFilled) {
      resolveOrigin(e);
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    if (trigger === 'hover') {
      setInternalFilled(false);
      onFillChange?.(false);
    }
    onMouseLeave?.(e);
  };

  const handleToggleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (origin === 'mouse' && !isFilled) resolveOrigin(e);
    const next = !isFilled;
    setInternalFilled(next);
    onFillChange?.(next);
  };

  const currentOriginStr =
    origin === 'mouse' ? `${mouseOrigin.x}% ${mouseOrigin.y}%` : getStaticOrigin(origin);

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocus={(e) => {
        if (trigger === 'hover') {
          setInternalFilled(true);
          onFillChange?.(true);
        }
        onFocus?.(e);
      }}
      onBlur={(e) => {
        if (trigger === 'hover') {
          setInternalFilled(false);
          onFillChange?.(false);
        }
        onBlur?.(e);
      }}
      className={`relative overflow-hidden box-border rounded-[1.125rem] p-7 cursor-pointer outline-none select-none isolate transition-all duration-500 ${className}`}
      style={{
        backgroundColor: baseColor,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: isFilled ? fillBorderColor : borderColor,
        transform: isFilled ? `translateY(${lift}px)` : 'translateY(0)',
        boxShadow:
          isFilled && glow
            ? `0 1rem 2.5rem -0.625rem ${glowColor}, 0 0 1.5rem -0.25rem ${glowColor}`
            : 'none',
        ...style,
      }}
      {...restProps}
    >
      {trigger === 'click' && (
        <button
          type="button"
          onClick={(e) => {
            handleToggleClick(e);
            onClick?.(e as unknown as MouseEvent<HTMLDivElement>);
          }}
          aria-label={title ? `Toggle ${title}` : 'Toggle card fill'}
          aria-pressed={isFilled}
          className="absolute inset-0 z-[3] cursor-pointer rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-white/70"
        />
      )}
      {/* Radial flood overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] will-change-[clip-path]"
        style={{
          background: fillColor,
          clipPath: isFilled
            ? `circle(142% at ${currentOriginStr})`
            : `circle(0% at ${currentOriginStr})`,
          transition: `clip-path ${duration}ms ${easing}`,
        }}
        aria-hidden="true"
      />

      {/* Card Content */}
      <div
        className="relative z-[2] flex flex-col"
        style={{
          color: isFilled ? fillTextColor : textColor,
          transition: `color ${duration}ms ${easing}`,
        }}
      >
        {icon && (
          <div
            className="mb-3.5 inline-flex items-center text-xl"
            style={{
              color: isFilled ? fillTextColor : textColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {icon}
          </div>
        )}
        {title && (
          <h3
            className="m-0 mb-2.5 font-bold text-base leading-snug tracking-tight"
            style={{
              color: isFilled ? fillTextColor : textColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {title}
          </h3>
        )}
        {description && (
          <p
            className="m-0 text-[0.84375rem] leading-relaxed"
            style={{
              color: isFilled ? fillSecondaryTextColor : secondaryTextColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  );
};

export default ColorFillCard;
