import VideoPlayer from "@/components/ui/video-player";

export function VideoPlayerSection() {
  return (
    <section className="flex min-h-[100svh] items-center bg-[#f5f4ef] px-[var(--mec-page-gutter)] py-16" aria-labelledby="mec-video-title">
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[.16em] text-[#6b6a63]">Inside MEC</p>
            <h2 id="mec-video-title" className="mt-3 text-[clamp(2.5rem,5vw,5.8rem)] font-black leading-[.9] tracking-[-.065em] text-[#11110f]">
              See learning<br />in motion.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#67675f]">Meet the builders, mentors and student teams shaping an AI-native engineering campus.</p>
        </div>
        <VideoPlayer src="https://videos.pexels.com/video-files/30333849/13003128_2560_1440_25fps.mp4" />
      </div>
    </section>
  );
}
