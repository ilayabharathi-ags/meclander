import type { ReactNode } from "react";
import { Users } from "lucide-react";

type TeamSectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  heading?: ReactNode;
  description: string;
  icon?: ReactNode;
};

export default function TeamSectionHeading({
  id,
  eyebrow,
  heading = "Meet the team",
  description,
  icon,
}: TeamSectionHeadingProps) {
  return (
    <div className="relative isolate mx-auto mb-12 flex max-w-4xl flex-col items-center px-4 text-center md:mb-16 lg:px-0">
      <div
        aria-hidden="true"
        className="mb-5 flex size-12 items-center justify-center rounded-xl bg-[var(--lime)] text-[#10120d]"
      >
        {icon ?? <Users className="size-6" strokeWidth={1.8} aria-hidden="true" />}
      </div>
      {eyebrow ? (
        <p className="home-section-label mb-3 text-[var(--mec-accent)]">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="relative mb-4 text-[var(--mec-text)] text-balance">
        {heading}
      </h2>
      <p className="max-w-2xl text-[var(--mec-secondary-text)] text-pretty">
        {description}
      </p>
    </div>
  );
}
