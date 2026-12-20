'use client';

import type { ReactNode } from 'react';

export default function EngineeringExperienceMotion({ children }: { children: ReactNode }) {
  return (
    <section
      className="mec-engineering-experience mec-wide-layout"
      aria-labelledby="mec-experience-heading"
    >
      {children}
    </section>
  );
}
