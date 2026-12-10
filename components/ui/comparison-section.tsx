import Image from "next/image";
import { sitePath } from '@/lib/site-path';
import { Check, X } from "lucide-react";

const comparisons = [
  "AI-native curriculum from the first semester",
  "Build and ship real products while learning",
  "18 months of cumulative industry experience",
  "Twelve-month industry residency before graduation",
  "Mentorship from experienced technology leaders",
  "Portfolio-first learning with visible outcomes",
  "Internships and live industry briefs built in",
  "Career preparation beyond placement training",
];

export default function ComparisonSection() {
  return (
    <section className="bg-card px-[var(--mec-page-gutter)] py-24 text-foreground" aria-labelledby="mec-comparison-title">
      <div className="mx-auto w-full max-w-[1500px]">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 uppercase text-muted-foreground">The MEC difference</p>
          <h2 id="mec-comparison-title" className="">
            Education, built differently.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            See how an AI-native education turns every semester into practical experience.
          </p>
        </header>

        <div className="mx-auto w-full max-w-[820px] overflow-hidden rounded-3xl">
          <div className="grid grid-cols-[minmax(0,1fr)_92px_82px] border-b-[0.5px] border-border md:grid-cols-[minmax(0,1fr)_180px_130px] xl:grid-cols-[minmax(0,1fr)_230px_160px]">
            <div className="flex items-end p-4 text-left uppercase text-muted-foreground md:p-5">What students receive</div>
            <div className="flex min-h-16 items-center justify-center bg-[var(--lime)] p-3 md:min-h-16 md:p-3">
              <Image src={sitePath("/mec-shield.png")} alt="Madras Engineering College" width={73} height={100} unoptimized loading="lazy" decoding="async" className="h-9 w-auto md:h-11" />
            </div>
            <div className="flex items-center justify-center p-3 text-center uppercase text-muted-foreground md:p-6">Others</div>
          </div>

          {comparisons.map((item) => (
            <div key={item} className="grid min-h-16 grid-cols-[minmax(0,1fr)_92px_82px] border-b-[0.5px] border-border last:border-b-0 md:min-h-16 md:grid-cols-[minmax(0,1fr)_180px_130px] xl:grid-cols-[minmax(0,1fr)_230px_160px]">
              <div className="flex items-center p-4 text-left text-muted-foreground md:px-5 md:py-2">{item}</div>
              <div className="flex items-center justify-center bg-[#f7ffd9]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#78bf00] text-white shadow-sm" aria-label="Included at MEC">
                  <Check className="h-3 w-3 stroke-[3.5]" />
                </span>
              </div>
              <div className="flex items-center justify-center">
                <span className="grid h-[14px] w-[14px] place-items-center rounded-full border border-red-500 text-red-500" aria-label="Typically not included">
                  <X className="h-2 w-2 stroke-[2.5]" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
