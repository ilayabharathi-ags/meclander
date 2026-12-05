"use client";
import LoginPage from '@/components/ui/gaming-login';

export default function AboutLoginDemo() {
  return <section id="login-design" aria-labelledby="about-video-heading" className="relative isolate flex min-h-screen w-full items-end justify-start overflow-hidden px-[var(--mec-page-gutter)] pb-24 pt-32">
    <LoginPage.VideoBackground videoUrl="https://cdn.21st.dev/assets/mirror/38/38f6c913209f4092ea0643267302c0b4873f6aeb56deeb59ead88c794340e84d.mp4" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
    <div className="relative z-20 max-w-3xl pr-20 text-left text-white lg:pr-0">
      <p className="mb-5 uppercase text-white/80">Your next chapter starts here</p>
      <h2 id="about-video-heading" className="">Big ideas.<br /><span className="text-[var(--lime)]">Begin with you.</span></h2>
      <p className="mt-6 max-w-lg text-white/80">Bring your curiosity. Build your confidence. Discover what you can become at MEC.</p>
    </div>
  </section>;
}
