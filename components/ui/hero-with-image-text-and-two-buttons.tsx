"use client";

import { sitePath } from '@/lib/site-path';
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";
import './hero-with-image-text-and-two-buttons.css';

function Hero() {
  return (
    <section className="home-feature-hero w-full bg-background px-[var(--mec-page-gutter)] py-20 text-neutral-950 lg:py-40" aria-labelledby="mec-image-hero-title">
      <div className="mx-auto w-full overflow-hidden rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
            <div>
              <Badge variant="outline" className="ai-tools-badge h-auto px-3 py-1">Admissions 2026</Badge>
            </div>
            <div className="flex flex-col gap-4">
              <h2 id="mec-image-hero-title" className="max-w-lg text-left text-5xl font-normal tracking-tighter md:text-7xl">
                Build what&apos;s next<br /><span className="ai-tools-highlight">with AI.</span>
              </h2>
              <p className="max-w-md text-left text-xl leading-relaxed tracking-tight text-neutral-600">
                MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="ai-tools-admissions h-11 gap-4 px-8" variant="outline" nativeButton={false} render={<a href={sitePath("/contact-us?interest=Admissions")} aria-label="Talk to admissions" />}>
                Talk to admissions <PhoneCall className="size-4" />
              </Button>
              <Button size="lg" className="ai-tools-enquire h-11 gap-4 px-8" nativeButton={false} render={<a href="https://wa.me/917002080020" aria-label="Enquire now" />}>
                Enquire now <MoveRight className="size-4" />
              </Button>
            </div>
          </div>
          <ul className="m-0 grid list-none grid-cols-3 content-center items-start gap-x-3 gap-y-7 p-6 sm:grid-cols-6 md:p-10 lg:gap-x-2" aria-label="AI tools">
            {LOGOS.slice(0, 12).map(({ name, Icon, color }) => (
              <li key={name} className="flex min-w-0 flex-col items-center gap-2 text-center">
                <span className="flex size-10 items-center justify-center">
                  <Icon className="size-8" style={{ color }} aria-hidden="true" />
                </span>
                <span className="text-xs font-medium leading-snug">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export { Hero };
