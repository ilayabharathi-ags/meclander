'use client';

import CTAWithVerticalMarquee from '@/components/ui/cta-with-text-marquee';
import { sitePath } from '@/lib/site-path';

const startupSteps = [
  'Find a real problem',
  'Talk to potential users',
  'Build a prototype',
  'Test with early users',
  'Refine your product',
  'Pitch your idea',
];

export default function ProgramMidCta() {
  return (
    <section
      className="mec-mid-cta !py-0 bg-black"
      aria-labelledby="mec-mid-cta-title"
    >
      <CTAWithVerticalMarquee
        heading={
          <>
            Turn your idea into{' '}
            <span className="text-[var(--mec-accent)]">a startup.</span>
          </>
        }
        headingId="mec-mid-cta-title"
        description="Explore entrepreneurship at MEC. Start with a problem worth solving, build a prototype, and use feedback from real users to decide what to build next."
        primaryCta={{
          label: 'EXPLORE PROGRAMS',
          href: sitePath('/programs'),
        }}
        secondaryCta={{
          label: 'TALK ABOUT YOUR IDEA',
          href: sitePath('/contact-us?interest=Startup+and+entrepreneurship'),
        }}
        items={startupSteps}
        speed={28}
      />
    </section>
  );
}
