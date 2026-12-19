import { sitePath } from '@/lib/site-path';

const STUDENT_SPRITE_URL = sitePath('/images/student-strip-sprite.webp');

export default function StudentBuiltStrip() {
  return (
    <section className="px-2 pt-8 text-[var(--mrf-text)] md:pt-10" aria-label="Built by MEC students">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 lg:flex-row lg:gap-6">
        <div className="flex justify-center pl-3" aria-label="First-year students">
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="relative -ml-3 inline-block size-9 shrink-0 overflow-hidden rounded-full border-2 border-[var(--mrf-ground)] sm:size-11"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={STUDENT_SPRITE_URL}
                alt=""
                width={960}
                height={96}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute top-0 h-full max-w-none"
                style={{ width: '1000%', left: `${-index * 100}%`, maxWidth: 'none', maxHeight: 'none' }}
              />
            </span>
          ))}
        </div>
        <p className="text-center">
          Built with ❤️ while learning - by our first-year students
        </p>
      </div>
    </section>
  );
}
