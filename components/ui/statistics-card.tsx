'use client';

import NumberFlow from '@number-flow/react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';

const chartData = [
  { value: 35, label: 'Semester 1', className: 'bg-[#ff7a59]', delay: 0.15 },
  { value: 44, label: 'Semester 2', className: 'bg-[#f2b84b] text-[#11110f]', delay: 0.22 },
  { value: 52, label: 'Semester 3', className: 'bg-[#8b6ee8]', delay: 0.3 },
  { value: null, label: 'Semester 4', className: 'bg-[#db87cc]', delay: 0.34 },
  { value: 68, label: 'Semester 5', className: 'bg-[#25bdb1]', delay: 0.38 },
  { value: null, label: 'Semester 6', className: 'bg-[#48c5db]', delay: 0.42 },
  { value: 80, label: 'Semester 7', className: 'bg-[#52a7ff]', delay: 0.46 },
  { value: 92, label: 'Semester 8', className: 'bg-[var(--lime)] text-[#11110f]', showToolTip: true, delay: 0.54 },
];

const candyPattern = {
  backgroundColor: '#f2f1eb',
  backgroundImage: 'linear-gradient(135deg,#e8e7e0 25%,transparent 25.5%,transparent 50%,#e8e7e0 50.5%,#e8e7e0 75%,transparent 75.5%,transparent)',
  backgroundSize: '10px 10px',
};

export function Stats() {
  return (
    <section className="flex min-h-[100svh] items-center bg-white py-20 text-[#11110f] sm:py-28">
      <div className="mx-auto w-[min(1280px,calc(100%-32px))]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-black uppercase tracking-[.18em] text-[#668000]">Learning that delivers</p>
          <h2 className="text-5xl font-black leading-[.95] tracking-[-.055em] sm:text-7xl">We don&apos;t just talk.<br />We build results.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/55">MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
        </div>

        <div className="relative mx-auto mt-16 flex h-[430px] w-full max-w-[1180px] items-end justify-center gap-2 sm:mt-20 sm:h-[500px] sm:gap-3">
          {chartData.map((props, index) => (
            <motion.div key={props.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: index * 0.12, type: 'spring', damping: 12 }} className="h-full min-w-0 flex-1">
              <BarChart {...props} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BarChart({ value, label, className = '', showToolTip = false, delay = 0 }: { value: number | null; label: string; className?: string; showToolTip?: boolean; delay?: number }) {
  return (
    <div className="group relative flex h-full w-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl" style={candyPattern}>
        {value !== null && (
        <motion.div initial={{ opacity: 0, scaleY: 0 }} whileInView={{ opacity: 1, scaleY: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.65, type: 'spring', damping: 20, delay }} style={{ height: `${value}%`, transformOrigin: 'bottom' }} className={cn('absolute bottom-0 w-full rounded-3xl bg-[#11110f] p-2 text-white sm:p-3', className)}>
          <div className="flex h-12 w-full items-center justify-center rounded-full bg-white/15 text-sm font-black tracking-tight sm:h-16 sm:text-lg"><NumberFlow value={value} suffix="%" /></div>
        </motion.div>
        )}
      </div>

      {showToolTip && <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: delay + 0.35 }} className="absolute bottom-[94%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#11110f] px-3 py-2 text-xs font-black uppercase tracking-[.08em] text-white after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#11110f]">MEC approach</motion.div>}
      <p className="mt-3 min-h-10 text-center text-[10px] font-bold uppercase leading-4 tracking-[.04em] text-black/55 sm:text-xs">{label}</p>
    </div>
  );
}
