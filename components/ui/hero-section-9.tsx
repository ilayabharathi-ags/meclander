'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import type { VariantProps } from 'class-variance-authority';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface StatProps {
  value: string;
  label: string;
  icon: ReactNode;
}

interface ActionProps {
  text: string;
  onClick: () => void;
  variant?: VariantProps<typeof buttonVariants>['variant'];
  className?: string;
}

interface HeroSectionProps {
  title: ReactNode;
  subtitle: string;
  actions: ActionProps[];
  stats: StatProps[];
  images: string[];
  className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.16 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.86 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } },
};

const floatingVariants: Variants = {
  animate: { y: [0, -8, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
};

export default function HeroSection({ title, subtitle, actions, stats, images, className }: HeroSectionProps) {
  return (
    <section className={cn('flex min-h-[100svh] w-full items-center overflow-hidden bg-[#f4f3ec] py-16 text-[#11110f] sm:py-24', className)}>
      <div className="mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <motion.div className="flex flex-col items-center text-center lg:items-start lg:text-left" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <motion.h2 className="text-5xl font-black tracking-[-.055em] sm:text-7xl" variants={itemVariants}>{title}</motion.h2>
          <motion.p className="mt-6 max-w-lg text-lg leading-8 text-black/60" variants={itemVariants}>{subtitle}</motion.p>
          <motion.div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start" variants={itemVariants}>
            {actions.map((action) => (
              <Button key={action.text} onClick={action.onClick} variant={action.variant} size="lg" className={cn('h-12 rounded-none px-6 text-sm font-black uppercase tracking-[.05em]', action.className)}>{action.text}</Button>
            ))}
          </motion.div>
          <motion.div className="mt-12 flex flex-wrap justify-center gap-7 lg:justify-start" variants={itemVariants}>
            {stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/7">{stat.icon}</div>
                <div><p className="text-xl font-black">{stat.value}</p><p className="text-sm text-black/55">{stat.label}</p></div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="relative h-[400px] w-full sm:h-[500px]" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div className="absolute -top-4 left-1/4 h-16 w-16 rounded-full bg-[#caff3d]/70" variants={floatingVariants} animate="animate" />
          <motion.div className="absolute bottom-0 right-1/4 h-12 w-12 rotate-12 rounded-lg bg-[#a98aff]/60" variants={floatingVariants} animate="animate" />
          <motion.div className="absolute bottom-1/4 left-4 h-7 w-7 rounded-full bg-[#55d8cb]/70" variants={floatingVariants} animate="animate" />
          {images.slice(0, 3).map((image, index) => {
            const positions = [
              'left-1/2 top-0 h-48 w-48 -translate-x-1/2 sm:h-64 sm:w-64',
              'right-0 top-1/3 h-40 w-40 sm:h-56 sm:w-56',
              'bottom-0 left-0 h-32 w-32 sm:h-48 sm:w-48',
            ];
            return <motion.div key={image} className={cn('absolute rounded-2xl bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,.18)]', positions[index])} variants={imageVariants}><img src={image} alt="MEC learning experience" className="h-full w-full rounded-xl object-cover" /></motion.div>;
          })}
        </motion.div>
      </div>
    </section>
  );
}
