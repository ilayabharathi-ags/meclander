"use client";

import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Component as AwardStamp } from "@/components/ui/stamp";

export default function AdmissionsAward() {
  return (
    <section className="w-full bg-card px-[var(--mec-page-gutter)] py-20 text-foreground lg:py-40" aria-labelledby="mec-award-title">
      <div className="mx-auto w-full overflow-hidden rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
            <div>
              <Badge variant="outline" className="h-auto px-3 py-1">Admissions 2026</Badge>
            </div>
            <div className="flex flex-col gap-4">
              <h2 id="mec-award-title" className="max-w-lg text-left text-5xl font-normal tracking-tighter md:text-7xl">
                Build what&apos;s next with AI.
              </h2>
              <p className="max-w-md text-left text-xl leading-relaxed tracking-tight text-muted-foreground">
                MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-11 gap-4 px-8" variant="outline" nativeButton={false} render={<a href="#contact" aria-label="Talk to admissions" />}>
                Talk to admissions <PhoneCall className="size-4" />
              </Button>
              <Button size="lg" className="h-11 gap-4 bg-[var(--lime)] px-8 text-primary-foreground hover:bg-primary/90" nativeButton={false} render={<a href="https://wa.me/917002080020" aria-label="Enquire now" />}>
                Enquire now <MoveRight className="size-4" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 content-center items-center justify-items-center gap-8 p-6 sm:grid-cols-3 sm:gap-4 sm:py-20 md:px-10">
            <div className="w-full max-w-64 sm:translate-y-8"><AwardStamp /></div>
            <div className="w-full max-w-64 sm:-translate-y-5"><AwardStamp /></div>
            <div className="w-full max-w-64 sm:translate-y-8"><AwardStamp /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
