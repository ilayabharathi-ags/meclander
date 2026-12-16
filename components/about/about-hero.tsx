import Image from "next/image";
import { sitePath } from "@/lib/site-path";

export default function AboutHero() {
  return (
    <section id="about-institution" aria-labelledby="about-title" className="ab-hero-stage">
      <Image
        src={sitePath("/hero-poster.webp")}
        alt="Group photo of the MEC community in the build studio"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="ab-hero-image"
      />
      <div className="ab-hero-copy">
        <h1 id="about-title">
          Madras<br />
          Engineering <span>College</span>
        </h1>
        <p>Based in Chennai, we bring engineering fundamentals together with hands-on projects, industry mentorship and entrepreneurship.</p>
      </div>
    </section>
  );
}
