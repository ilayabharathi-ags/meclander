'use client';

import CTAWithVerticalMarquee from '@/components/ui/cta-with-text-marquee';
import type { Program } from '@/lib/programs';

export default function ProgramMidCta({
  program,
  actionHref,
}: {
  program: Program;
  actionHref: string;
}) {
  const marqueeItems = [
    ...program.careers,
    'Campus Build Studios',
    'Faculty Mentorship',
  ];

  return (
    <section
      className="mec-mid-cta !py-0 bg-black"
      aria-labelledby="mec-mid-cta-title"
    >
      <CTAWithVerticalMarquee
        heading={
          <>
            Guidance built for every{' '}
            <span className="text-[var(--mec-accent)]">engineering ambition.</span>
          </>
        }
        headingId="mec-mid-cta-title"
        description={`Book a free admissions conversation to explore ${program.title}, tour campus build studios, and plan your next chapter at MEC.`}
        primaryCta={{
          label: 'BOOK A FREE CALL',
          href: actionHref,
        }}
        secondaryCta={{
          label: 'EXPLORE PROGRAMS',
          href: '/programs',
        }}
        items={marqueeItems}
        speed={28}
      />
    </section>
  );
}
