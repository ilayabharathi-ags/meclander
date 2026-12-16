'use client';

import * as React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import './floating-icons-hero.css';

export interface FloatingIconItem {
  id: number;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  className: string;
}

export interface FloatingIconsHeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  icons: FloatingIconItem[];
  splitIcons?: FloatingIconItem[];
  mobileIcons?: FloatingIconItem[];
  layout?: 'centered' | 'split';
  eyebrow?: string;
  embedded?: boolean;
  bareIcons?: boolean;
  headingId?: string;
}

type TileTarget = {
  el: HTMLDivElement;
  getOffset: () => { x: number; y: number };
  setOffset: (nx: number, ny: number) => void;
  cx: number;
  cy: number;
  visible: boolean;
};

const FloatingIconTile = ({
  tilesRef,
  iconData,
  index,
  reducedMotion,
  bare,
  sizeMode = 'default',
}: {
  tilesRef: React.RefObject<Set<TileTarget>>;
  iconData: FloatingIconItem;
  index: number;
  reducedMotion: boolean;
  bare: boolean;
  sizeMode?: 'default' | 'grid' | 'mobile';
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInFlow = sizeMode === 'grid' || sizeMode === 'mobile';

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 24, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 180, damping: 24, mass: 0.8 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const target: TileTarget = {
      el,
      getOffset: () => ({ x: x.get(), y: y.get() }),
      setOffset: (nx: number, ny: number) => {
        x.set(nx);
        y.set(ny);
      },
      cx: 0,
      cy: 0,
      visible: false,
    };
    const registry = tilesRef.current;
    registry.add(target);
    return () => {
      registry.delete(target);
    };
  }, [tilesRef, x, y, reducedMotion]);

  const duration = 5 + (index % 5) * 0.9;
  const delay = -((index * 1.13) % duration);

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      initial={reducedMotion || bare ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: reducedMotion ? 0 : index * 0.05,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'floating-icons-hero__tile',
        isInFlow ? 'relative flex items-center justify-center' : 'absolute',
        iconData.className,
      )}
    >
      <div
        className={cn(
          'floating-icons-hero__badge flex items-center justify-center',
          isInFlow ? 'floating-icons-hero__badge--float-sm' : 'floating-icons-hero__badge--float',
          !bare &&
            'w-12 h-12 sm:w-14 sm:h-14 lg:w-[4.25rem] lg:h-[4.25rem] p-2.5 sm:p-3 rounded-2xl lg:rounded-3xl bg-white shadow-[0_0.875rem_2.125rem_-0.5rem_rgba(6,19,55,0.28)] border border-black/10',
          bare &&
            sizeMode === 'default' &&
            'w-11 h-11 sm:w-12 sm:h-12 lg:w-[3.375rem] lg:h-[3.375rem] p-0 bg-transparent border-0 shadow-none',
          bare &&
            sizeMode === 'grid' &&
            'w-9 h-9 md:w-9 md:h-9 lg:w-10 lg:h-10 xl:w-11 xl:h-11 p-0 bg-transparent border-0 shadow-none',
          bare &&
            sizeMode === 'mobile' &&
            'w-9 h-9 p-0 bg-transparent border-0 shadow-none',
        )}
        style={
          {
            '--mec-float-dur': `${duration}s`,
            '--mec-float-delay': `${delay.toFixed(2)}s`,
          } as React.CSSProperties
        }
      >
        <iconData.icon
          className={cn(
            'text-[#11170d]',
            !bare && 'w-6 h-6 sm:w-7 sm:h-7 lg:w-9 lg:h-9',
            bare && sizeMode === 'default' && 'w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12',
            bare && sizeMode === 'grid' && 'w-8 h-8 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl:h-10',
            bare && sizeMode === 'mobile' && 'w-8 h-8',
          )}
        />
      </div>
    </motion.div>
  );
};

/**
 * Interactive floating-icons hero block supporting standalone full-bleed usage
 * as well as transparent embedded composition atop custom section backgrounds.
 */
const FloatingIconsHero = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & FloatingIconsHeroProps
>(
  (
    {
      className,
      title,
      subtitle,
      ctaText,
      ctaHref,
      icons,
      splitIcons,
      mobileIcons,
      layout = 'centered',
      eyebrow,
      embedded = false,
      bareIcons,
      headingId,
      ...props
    },
    ref,
  ) => {
    const pointerRef = React.useRef({ x: 0, y: 0 });
    const tilesRef = React.useRef<Set<TileTarget>>(new Set());
    const rafRef = React.useRef(0);
    const containerRef = React.useRef<HTMLElement | null>(null);
    const reducedMotion = !!useReducedMotion();
    const Heading = embedded ? 'h2' : 'h1';
    const useBareIcons = bareIcons ?? embedded;
    const isSplit = layout === 'split';
    const hasMobileGrid = Boolean(embedded && mobileIcons && mobileIcons.length > 0);
    const desktopIcons = isSplit ? (splitIcons ?? icons) : icons;

    const setContainerRef = React.useCallback(
      (node: HTMLElement | null) => {
        containerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    React.useEffect(() => {
      const node = containerRef.current;
      if (!node || typeof IntersectionObserver === 'undefined') return;

      let active = false;
      let hasOffset = false;

      const measureRestPositions = () => {
        const nodeRect = node.getBoundingClientRect();
        for (const target of tilesRef.current) {
          const rect = target.el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) {
            target.visible = false;
            continue;
          }
          const cur = target.getOffset();
          target.visible = true;
          target.cx = rect.left - cur.x - nodeRect.left + rect.width / 2;
          target.cy = rect.top - cur.y - nodeRect.top + rect.height / 2;
        }
      };

      const resetOffsets = () => {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
        if (!hasOffset) return;
        hasOffset = false;
        for (const target of tilesRef.current) {
          target.setOffset(0, 0);
        }
      };

      const onWindowMouseMove = (event: MouseEvent) => {
        pointerRef.current.x = event.clientX;
        pointerRef.current.y = event.clientY;
        if (reducedMotion || rafRef.current) return;
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = 0;
          const { x: px, y: py } = pointerRef.current;
          const heroRect = node.getBoundingClientRect();
          if (
            px < heroRect.left - 150 ||
            px > heroRect.right + 150 ||
            py < heroRect.top - 150 ||
            py > heroRect.bottom + 150
          ) {
            resetOffsets();
            return;
          }

          let anyMoved = false;
          for (const target of tilesRef.current) {
            if (!target.visible) continue;
            const dx = px - (heroRect.left + target.cx);
            const dy = py - (heroRect.top + target.cy);
            const dist = Math.hypot(dx, dy);
            if (dist < 150 && dist > 0) {
              const angle = Math.atan2(dy, dx);
              const force = (1 - dist / 150) * 44;
              target.setOffset(-Math.cos(angle) * force, -Math.sin(angle) * force);
              anyMoved = true;
            } else {
              target.setOffset(0, 0);
            }
          }
          hasOffset = anyMoved;
        });
      };

      const resizeObserver =
        typeof ResizeObserver === 'undefined'
          ? null
          : new ResizeObserver(() => {
              measureRestPositions();
            });
      resizeObserver?.observe(node);

      const setListening = (listen: boolean) => {
        if (listen === active) return;
        active = listen;
        if (listen && !reducedMotion) {
          measureRestPositions();
          window.addEventListener('mousemove', onWindowMouseMove, { passive: true });
          window.addEventListener('blur', resetOffsets);
          document.addEventListener('mouseleave', resetOffsets);
        } else {
          window.removeEventListener('mousemove', onWindowMouseMove);
          window.removeEventListener('blur', resetOffsets);
          document.removeEventListener('mouseleave', resetOffsets);
          resetOffsets();
        }
      };

      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          node.dataset.heroOffscreen = entry.isIntersecting ? 'false' : 'true';
          setListening(entry.isIntersecting);
        },
        { rootMargin: '120px 0px' },
      );
      io.observe(node);

      return () => {
        io.disconnect();
        resizeObserver?.disconnect();
        setListening(false);
      };
    }, [reducedMotion]);

    const inner = (
      <>
        {!isSplit && (
          <div
            className={cn(
              'floating-icons-hero__field pointer-events-none absolute inset-0 w-full h-full',
              hasMobileGrid && 'hidden md:block',
            )}
          >
            {desktopIcons.map((iconData, index) => (
              <FloatingIconTile
                key={iconData.id}
                tilesRef={tilesRef}
                iconData={iconData}
                index={index}
                reducedMotion={reducedMotion}
                bare={useBareIcons}
              />
            ))}
          </div>
        )}

        <div
          className={cn(
            'floating-icons-hero__content relative z-10',
            isSplit
              ? 'text-left'
              : hasMobileGrid
                ? 'text-left md:text-center md:px-4 md:mx-auto md:max-w-4xl'
                : embedded
                  ? 'text-center px-4 mx-auto max-w-4xl'
                  : 'text-center px-4 mx-auto max-w-2xl',
          )}
        >
          <div className="floating-icons-hero__stack">
            {eyebrow ? (
              <p
                className={cn(
                  'floating-icons-hero__eyebrow',
                  hasMobileGrid && 'md:hidden',
                )}
              >
                {eyebrow}
              </p>
            ) : null}
            <Heading
              id={headingId}
              className={cn(
                'floating-icons-hero__title tracking-tight font-bold',
                embedded
                  ? 'text-[clamp(2.5rem,5.8vw,5.625rem)] leading-[1.03] text-[#11170d]'
                  : 'text-5xl md:text-7xl bg-gradient-to-b from-foreground to-foreground/70 text-transparent bg-clip-text',
              )}
            >
              {title}
            </Heading>
            <p
              className={cn(
                'floating-icons-hero__subtitle mt-4 sm:mt-5 max-w-lg text-[0.9375rem] sm:text-[1.0625rem] leading-relaxed',
                isSplit
                  ? 'text-[#212b15] font-medium'
                  : hasMobileGrid
                    ? 'text-[#212b15] font-medium md:mx-auto'
                    : embedded
                      ? 'text-[#212b15] font-medium mx-auto'
                      : 'text-lg text-muted-foreground mx-auto',
              )}
            >
              {subtitle}
            </p>
            <div
              className={cn(
                'floating-icons-hero__btn-wrap flex',
                isSplit
                  ? 'justify-start mt-7 sm:mt-8'
                  : hasMobileGrid
                    ? 'justify-start mt-6 md:justify-center md:mt-10'
                    : embedded
                      ? 'justify-center mt-8 sm:mt-10'
                      : 'justify-center mt-6 sm:mt-8',
              )}
            >
              <Button
                size="lg"
                nativeButton={false}
                render={<a href={ctaHref} aria-label={ctaText} />}
                className={cn(
                  embedded
                    ? 'floating-icons-hero__cta h-auto rounded-lg bg-[#0d120a] text-white hover:bg-[#1a2214] px-7 py-3.5 text-[0.9375rem] font-semibold shadow-[0_0.625rem_1.5rem_-0.375rem_rgba(6,19,55,0.38)]'
                    : 'px-8 py-6 text-base font-semibold',
                )}
              >
                {ctaText}
              </Button>
            </div>
          </div>
        </div>

        {isSplit && (
          <div className="floating-icons-hero__field floating-icons-hero__field--grid hidden md:grid md:grid-cols-9 justify-items-center items-center gap-x-4 gap-y-5 lg:gap-x-6 lg:gap-y-7 pointer-events-none relative flex-1 self-stretch">
            {desktopIcons.map((iconData, index) => (
              <FloatingIconTile
                key={iconData.id}
                tilesRef={tilesRef}
                iconData={iconData}
                index={index}
                reducedMotion={reducedMotion}
                bare={useBareIcons}
                sizeMode="grid"
              />
            ))}
          </div>
        )}

        {hasMobileGrid && mobileIcons && (
          <div className="floating-icons-hero__mobile-field grid grid-cols-6 justify-items-center items-center gap-x-2.5 gap-y-3.5 md:hidden pointer-events-none w-full">
            {mobileIcons.map((iconData, index) => (
              <FloatingIconTile
                key={iconData.id}
                tilesRef={tilesRef}
                iconData={iconData}
                index={index}
                reducedMotion={reducedMotion}
                bare={useBareIcons}
                sizeMode="mobile"
              />
            ))}
          </div>
        )}
      </>
    );

    if (embedded) {
      return (
        <div
          ref={setContainerRef as React.Ref<HTMLDivElement>}
          className={cn(
            'floating-icons-hero relative w-full flex-1 flex items-center justify-center bg-transparent',
            className,
          )}
          {...(props as React.HTMLAttributes<HTMLDivElement>)}
        >
          {inner}
        </div>
      );
    }

    return (
      <section
        ref={setContainerRef}
        className={cn(
          'floating-icons-hero relative w-full h-screen min-h-[43.75rem] flex items-center justify-center overflow-hidden bg-background',
          className,
        )}
        {...props}
      >
        {inner}
      </section>
    );
  },
);

FloatingIconsHero.displayName = 'FloatingIconsHero';

export { FloatingIconsHero };
