import Image from "next/image";
import { sitePath } from '@/lib/site-path';
export default function StudentBuiltStrip() {
  return (
    <section className="px-2 pt-8 text-[var(--mrf-text)] md:pt-10" aria-label="Built by MEC students">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 lg:flex-row lg:gap-6">
        <div className="flex justify-center pl-3" aria-label="First-year students">
          {Array.from({ length: 10 }, (_, index) => (
            <Image
              unoptimized
              width={44}
              height={44}
              key={index}
              src={sitePath(`/student-${index + 1}.png`)}
              alt=""
              aria-hidden="true"
              className="-ml-3 size-9 rounded-full border-2 border-[var(--mrf-ground)] object-cover sm:size-11"
            />
          ))}
        </div>
        <p className="text-center text-sm font-medium tracking-[-0.02em] sm:text-base">
          Built with ❤️ while learning - by our first-year students
        </p>
      </div>
    </section>
  );
}
