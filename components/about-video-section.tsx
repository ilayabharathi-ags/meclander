import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import VideoPlayer from "@/components/ui/video-player";
import { sitePath } from "@/lib/site-path";

export default function AboutVideoSection() {
  return (
    <section
      id="about-video"
      aria-labelledby="about-video-heading"
      className="bg-[#080a07] px-[var(--mec-page-gutter)] py-16 md:py-24"
    >
      <header className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
        <p className="home-section-label mb-3 text-[var(--mec-accent)]">Inside the campus</p>
        <h2 id="about-video-heading" className="text-[var(--mec-text)] text-balance">
          Education, built differently.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[var(--mec-secondary-text)] text-pretty">
          Take a walk through Tambaram Road campus studios, collaborative student spaces, and hands-on AI learning labs.
        </p>
      </header>

      <VideoPlayer
        src="https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4"
        poster={sitePath("/hero-poster.webp")}
        title="Madras Engineering College campus walkthrough"
        className="!inline-size-full !w-full max-w-5xl !aspect-video"
      />

      <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-[var(--mec-border)] pt-6">
        <p className="text-sm text-[var(--mec-secondary-text)]">
          Campus walkthrough · Laboratories, studio floor, hostel &amp; student commons
        </p>
        <Link
          href="/campus-life"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--lime)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
        >
          Explore full Campus Life
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
