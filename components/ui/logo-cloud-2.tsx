import type * as React from "react";
import { cn } from "@/lib/utils";
import { universityLogos } from "@/lib/university-logos";

const logos = universityLogos;

export function LogoCloud({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("grid grid-cols-2 gap-px border border-neutral-100 bg-neutral-100 sm:grid-cols-3 lg:grid-cols-6", className)} {...props}>
      {logos.map((logo) => (
        <div key={logo.src} className="flex h-28 min-w-0 flex-col items-center justify-center gap-3 bg-white px-5 md:h-32 md:px-7">
          <img src={logo.src} alt={logo.name} loading="lazy" className="max-h-12 w-auto max-w-[140px] object-contain" />
          <span className="text-[10px] uppercase tracking-widest text-neutral-500">{logo.country}</span>
        </div>
      ))}
    </div>
  );
}
