'use client';

import type { ComponentProps } from 'react';
import type { TargetAndTransition } from 'motion/react';
import { motion } from 'motion/react';

import { cn } from '@/lib/utils';

const initialProps: TargetAndTransition = {
  pathLength: 0,
  opacity: 0,
};

const animateProps: TargetAndTransition = {
  pathLength: 1,
  opacity: 1,
};

type Props = Omit<ComponentProps<typeof motion.svg>, 'onAnimationComplete'> & {
  speed?: number;
  onAnimationComplete?: (this: void) => void;
};

function AppleHelloVietnameseEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const calc = (x: number) => x * speed;

  return (
    <motion.svg
      className={cn('h-20', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1009 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="14.8883"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <title>xin chào</title>

      {/* x1 */}
      <motion.path
        d="M102.233 96.2277C75.6823 127.245 45.1612 158.759 11.4143 190.521"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: 'easeInOut',
          opacity: { duration: 0.15 },
        }}
      />

      {/* x2 */}
      <motion.path
        d="M7.69214 116.575C9.67725 105.16 16.8733 95.7311 28.5358 95.7311C40.4465 95.7311 46.8981 105.408 53.3497 124.019C56.7409 133.283 60.1322 142.547 63.5234 151.81C73.689 179.58 81.1988 191.513 100.855 191.513C128.722 191.513 154.043 159.148 161.595 118.502C162.929 111.321 164.774 103.736 166.043 96.2273"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.7),
          ease: 'easeInOut',
          delay: calc(0.4),
          opacity: { duration: 0.35, delay: calc(0.4) },
        }}
      />

      {/* i */}
      <motion.path
        d="M166.043 96.2273C163.191 113.101 160.565 126.997 158.92 139.404C157.989 147.592 157.544 154.54 157.596 161.488C157.729 179.354 164.764 191.513 182.695 191.513C209.39 191.513 236.181 159.123 243.73 118.5C245.064 111.321 247.012 103.759 248.139 96.2273"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.5),
          ease: 'easeOut',
          delay: calc(1),
          opacity: { duration: 0.25, delay: calc(1) },
        }}
      />

      {/* n1 */}
      <motion.path
        d="M248.139 96.2278C243.424 127.741 239.454 158.759 234.491 190.272"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.3),
          ease: 'easeOut',
          delay: calc(1.5),
          opacity: { duration: 0.15, delay: calc(1.5) },
        }}
      />

      {/* n2 */}
      <motion.path
        d="M237.873 167.951C244.704 121.32 265.508 94.2422 290.322 94.2422C307.692 94.2422 316.625 106.153 315.136 123.026C313.896 135.681 309.677 150.322 308.685 162.729C307.444 179.85 316.499 191.513 330.769 191.513C348.722 191.513 359.309 179.314 364.143 165.965"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.9),
          ease: 'easeOut',
          delay: calc(1.8),
          opacity: { duration: 0.45, delay: calc(1.8) },
        }}
      />

      {/* c, h1 */}
      <motion.path
        d="M535.91 109.876C531.265 100.446 520.943 93.4984 505.459 93.4984C476.516 93.4984 462.044 117.816 462.044 143.374C462.044 171.503 482.265 192.506 511.307 192.506C559.762 192.506 592.902 136.708 621.581 97.8807C640.764 71.9101 649.874 49.2359 650.372 31.1674C650.62 17.7684 644.168 7.60362 632.01 7.60362C618.61 7.60362 610.173 17.7684 604.963 41.1011C599.255 66.7441 595.037 96.1684 584.367 190.521"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(1.1),
          ease: 'easeInOut',
          delay: calc(2.6),
          opacity: { duration: 0.55, delay: calc(2.6) },
        }}
      />

      {/* h2 */}
      <motion.path
        d="M585.413 181.299C590.677 135.025 611.663 98.2125 638.213 98.2125C654.094 98.2125 664.187 110.868 661.321 128.982C659.708 139.652 656.794 152.059 655.128 164.217C653.102 179.602 658.89 191.513 676.813 191.513C702.178 191.513 717.375 164.077 725.613 135.196"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(1),
          ease: 'easeInOut',
          delay: calc(3.6),
          opacity: { duration: 0.5, delay: calc(3.6) },
        }}
      />

      {/* a1 */}
      <motion.path
        d="M803.871 112.995C799.007 101.8 788.666 94.2423 772.207 94.2423C744.912 94.2423 724.398 121.538 723.052 150.818C721.878 177.617 734.244 192.681 751.857 192.505C776.858 192.255 795.234 167.699 803.437 115.742C804.449 109.332 805.498 102.638 806.51 96.2274"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.8),
          ease: 'easeOut',
          delay: calc(4.6),
          opacity: { duration: 0.4, delay: calc(4.6) },
        }}
      />

      {/* a2, o */}
      <motion.path
        d="M806.51 96.2274C805.486 102.73 804.461 109.232 803.436 115.735C798.955 144.175 796.887 155.395 797.109 162.729C797.628 179.85 803.785 191.513 820.064 191.513C842.563 191.513 860.966 164.721 870.266 138.289C879.653 111.612 891.315 94.9867 915.633 94.9867C935.732 94.9867 951.613 109.875 951.613 137.915C951.613 168.932 931.489 192.257 906.059 192.505C883.681 192.753 868.983 174.639 870.471 147.344C872.208 117.071 890.571 94.9867 914.64 94.9867C928.536 94.9867 940.207 101.164 949.38 107.89C974.247 126.031 993.407 114.82 1000.74 96.8832"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(1.5),
          ease: 'easeOut',
          delay: calc(5.4),
          opacity: { duration: 0.75, delay: calc(5.4) },
        }}
      />

      {/* sign */}
      <motion.path
        className="stroke-yellow-400"
        d="M763.027 19.3039C768.734 34.6886 780.397 48.3362 792.059 55.5322"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.8),
          ease: 'easeInOut',
          delay: calc(7),
          opacity: { duration: 0.4, delay: calc(7) },
        }}
        onAnimationComplete={onAnimationComplete ? () => onAnimationComplete() : undefined}
      />
    </motion.svg>
  );
}

function AppleHelloEnglishEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const calc = (x: number) => x * speed;

  return (
    <motion.svg
      className={cn('h-20', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 638 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="14.8883"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <title>hello</title>

      {/* h1 */}
      <motion.path
        d="M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(0.8),
          ease: 'easeInOut',
          opacity: { duration: 0.4 },
        }}
      />

      {/* h2, ello */}
      <motion.path
        d="M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 560.792 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186"
        style={{ strokeLinecap: 'round' }}
        initial={initialProps}
        animate={animateProps}
        transition={{
          duration: calc(2.8),
          ease: 'easeInOut',
          delay: calc(0.7),
          opacity: { duration: 0.7, delay: calc(0.7) },
        }}
        onAnimationComplete={onAnimationComplete ? () => onAnimationComplete() : undefined}
      />
    </motion.svg>
  );
}

const CAMPUS_LIFE_STROKES: Array<{
  d: string;
  delay: number;
  duration: number;
  ease?: 'easeInOut' | 'easeOut';
}> = [
  {
    d: 'M 138.0 48.0 C 135.3 43.7, 130.7 27.3, 122.0 22.0 C 113.3 16.7, 99.3 12.0, 86.0 16.0 C 72.7 20.0, 52.7 29.0, 42.0 46.0 C 31.3 63.0, 22.3 96.0, 22.0 118.0 C 21.7 140.0, 29.3 165.7, 40.0 178.0 C 50.7 190.3, 70.3 194.3, 86.0 192.0 C 101.7 189.7, 126.0 168.7, 134.0 164.0',
    delay: 0,
    duration: 0.45,
  },
  {
    d: 'M 224.0 108.0 C 220.0 105.8, 210.0 95.0, 200.0 95.0 C 190.0 95.0, 172.7 98.5, 164.0 108.0 C 155.3 117.5, 147.0 138.2, 148.0 152.0 C 149.0 165.8, 160.0 188.0, 170.0 191.0 C 180.0 194.0, 198.3 184.5, 208.0 170.0 C 217.7 155.5, 225.7 103.3, 228.0 104.0 C 230.3 104.7, 221.0 159.7, 222.0 174.0 C 223.0 188.3, 228.7 193.0, 234.0 190.0 C 239.3 187.0, 250.7 161.7, 254.0 156.0',
    delay: 0.38,
    duration: 0.45,
    ease: 'easeOut',
  },
  {
    d: 'M 252.0 152.0 C 254.7 143.0, 262.3 107.0, 268.0 98.0 C 273.7 89.0, 284.0 83.0, 286.0 98.0 C 288.0 113.0, 281.0 173.0, 280.0 188.0',
    delay: 0.78,
    duration: 0.18,
    ease: 'easeOut',
  },
  {
    d: 'M 284.0 144.0 C 288.0 136.0, 300.0 103.7, 308.0 96.0 C 316.0 88.3, 329.0 82.7, 332.0 98.0 C 335.0 113.3, 327.0 173.0, 326.0 188.0',
    delay: 0.94,
    duration: 0.18,
    ease: 'easeOut',
  },
  {
    d: 'M 330.0 144.0 C 334.7 136.0, 349.7 103.0, 358.0 96.0 C 366.3 89.0, 377.3 89.0, 380.0 102.0 C 382.7 115.0, 372.0 159.3, 374.0 174.0 C 376.0 188.7, 384.0 195.7, 392.0 190.0 C 400.0 184.3, 417.0 148.3, 422.0 140.0',
    delay: 1.1,
    duration: 0.24,
    ease: 'easeOut',
  },
  {
    d: 'M 428.0 102.0 C 423.3 127.7, 404.7 230.3, 400.0 256.0',
    delay: 1.3,
    duration: 0.18,
    ease: 'easeOut',
  },
  {
    d: 'M 424.0 128.0 C 429.3 122.5, 444.0 97.0, 456.0 95.0 C 468.0 93.0, 490.7 104.2, 496.0 116.0 C 501.3 127.8, 496.0 153.5, 488.0 166.0 C 480.0 178.5, 459.7 190.0, 448.0 191.0 C 436.3 192.0, 423.0 175.2, 418.0 172.0',
    delay: 1.44,
    duration: 0.3,
    ease: 'easeOut',
  },
  {
    d: 'M 492.0 164.0 C 496.7 154.3, 515.0 116.7, 520.0 106.0 C 525.0 95.3, 522.7 89.3, 522.0 100.0 C 521.3 110.7, 513.7 154.8, 516.0 170.0 C 518.3 185.2, 527.0 192.7, 536.0 191.0 C 545.0 189.3, 562.0 175.2, 570.0 160.0 C 578.0 144.8, 583.0 97.7, 584.0 100.0 C 585.0 102.3, 574.3 159.0, 576.0 174.0 C 577.7 189.0, 587.7 190.7, 594.0 190.0 C 600.3 189.3, 610.7 173.3, 614.0 170.0',
    delay: 1.68,
    duration: 0.38,
    ease: 'easeOut',
  },
  {
    d: 'M 704.0 110.0 C 699.7 107.3, 686.7 93.7, 678.0 94.0 C 669.3 94.3, 653.0 104.3, 652.0 112.0 C 651.0 119.7, 663.0 132.3, 672.0 140.0 C 681.0 147.7, 703.7 149.7, 706.0 158.0 C 708.3 166.3, 695.0 185.0, 686.0 190.0 C 677.0 195.0, 659.7 191.0, 652.0 188.0 C 644.3 185.0, 642.0 174.7, 640.0 172.0',
    delay: 2.0,
    duration: 0.3,
    ease: 'easeOut',
  },
  {
    d: 'M 778.0 170.0 C 784.7 159.7, 806.0 130.7, 818.0 108.0 C 830.0 85.3, 847.0 50.3, 850.0 34.0 C 853.0 17.7, 842.0 11.7, 836.0 10.0 C 830.0 8.3, 820.0 8.0, 814.0 24.0 C 808.0 40.0, 802.0 80.7, 800.0 106.0 C 798.0 131.3, 798.0 161.7, 802.0 176.0 C 806.0 190.3, 815.3 193.7, 824.0 192.0 C 832.7 190.3, 849.0 170.3, 854.0 166.0',
    delay: 2.28,
    duration: 0.35,
  },
  {
    d: 'M 854.0 166.0 C 857.7 155.3, 874.0 100.7, 876.0 102.0 C 878.0 103.3, 864.3 159.2, 866.0 174.0 C 867.7 188.8, 878.0 192.3, 886.0 191.0 C 894.0 189.7, 909.3 170.2, 914.0 166.0',
    delay: 2.56,
    duration: 0.24,
    ease: 'easeOut',
  },
  {
    d: 'M 887 46 L 889 46',
    delay: 2.76,
    duration: 0.12,
    ease: 'easeOut',
  },
  {
    d: 'M 914.0 166.0 C 921.3 155.3, 944.7 124.7, 958.0 102.0 C 971.3 79.3, 990.0 45.3, 994.0 30.0 C 998.0 14.7, 987.7 11.3, 982.0 10.0 C 976.3 8.7, 966.7 4.0, 960.0 22.0 C 953.3 40.0, 949.3 81.3, 942.0 118.0 C 934.7 154.7, 923.0 219.0, 916.0 242.0 C 909.0 265.0, 902.0 258.0, 890.0 244.0',
    delay: 2.82,
    duration: 0.35,
  },
  {
    d: 'M 922.0 122.0 C 933.3 120.7, 978.7 115.3, 990.0 114.0',
    delay: 3.1,
    duration: 0.16,
    ease: 'easeOut',
  },
  {
    d: 'M 990.0 168.0 C 1000.0 164.0, 1034.3 153.0, 1046.0 144.0 C 1057.7 135.0, 1064.7 122.2, 1064.0 114.0 C 1063.3 105.8, 1051.3 94.0, 1042.0 95.0 C 1032.7 96.0, 1014.0 107.8, 1008.0 120.0 C 1002.0 132.2, 1001.0 156.2, 1006.0 168.0 C 1011.0 179.8, 1025.3 191.3, 1038.0 191.0 C 1050.7 190.7, 1074.7 170.2, 1082.0 166.0',
    delay: 3.22,
    duration: 0.34,
  },
  {
    d: 'M 1114 185 L 1116 185',
    delay: 3.52,
    duration: 0.14,
    ease: 'easeOut',
  },
];

/**
 * Hand-drawn cursive stroke animation rendering "Campus life." using the Apple Hello effect.
 */
function CampusLifeHelloEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const calc = (x: number) => x * speed;

  return (
    <motion.svg
      className={cn('h-24', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1152 272"
      fill="none"
      stroke="currentColor"
      strokeWidth="14.5"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      aria-hidden="true"
      {...props}
    >
      <title>Campus life.</title>
      {CAMPUS_LIFE_STROKES.map((stroke, idx) => (
        <motion.path
          key={stroke.d}
          d={stroke.d}
          style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
          initial={initialProps}
          animate={animateProps}
          transition={{
            duration: calc(stroke.duration),
            ease: stroke.ease ?? 'easeInOut',
            delay: calc(stroke.delay),
            opacity: {
              duration: calc(Math.min(stroke.duration * 0.5, 0.25)),
              delay: calc(stroke.delay),
            },
          }}
          onAnimationComplete={
            idx === CAMPUS_LIFE_STROKES.length - 1 && onAnimationComplete
              ? () => onAnimationComplete()
              : undefined
          }
        />
      ))}
    </motion.svg>
  );
}

export { AppleHelloEnglishEffect, AppleHelloVietnameseEffect, CampusLifeHelloEffect };
