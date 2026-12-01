import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Logo = {
  src?: string;
  icon?: ReactNode;
  name?: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-3xl grid-cols-2 rounded-lg bg-border shadow md:grid-cols-4",
        className
      )}
      {...props}
    >
      {logos.map((logo) => (
        <div
          className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-lg border bg-background px-3 py-8"
          key={logo.alt}
        >
          {logo.icon ?? (
          <img
            alt={logo.alt}
            className="pointer-events-none block h-4 max-w-full select-none object-contain md:h-5 dark:brightness-0 dark:invert"
            height={logo.height}
            loading="lazy"
            src={logo.src}
            width={logo.width}
          />
          )}
          {logo.name && <span className="text-center text-sm font-medium leading-snug">{logo.name}</span>}
        </div>
      ))}
    </div>
  );
}

export default LogoCloud;
