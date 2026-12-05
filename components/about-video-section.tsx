import VideoPlayer from "@/components/ui/video-player";

export default function AboutVideoSection() {
  return (
    <section id="about-video" aria-labelledby="about-video-heading" className="bg-card px-[var(--mec-page-gutter)] py-16 md:py-24">
      <header className="mx-auto mb-12 max-w-6xl text-center md:mb-16">
        <p className="mb-4 uppercase text-muted-foreground">The MEC difference</p>
        <h2 id="about-video-heading" className="text-foreground">
          Education, built differently.
        </h2>
        <p className="mx-auto mt-6 max-w-4xl text-muted-foreground">
          See how an AI-native education turns every semester into practical experience.
        </p>
      </header>
      <VideoPlayer src="https://videos.pexels.com/video-files/30333849/13003128_2560_1440_25fps.mp4" />
    </section>
  );
}
