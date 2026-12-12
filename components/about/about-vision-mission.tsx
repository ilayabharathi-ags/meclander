import Image from "next/image";
import { sitePath } from "@/lib/site-path";

const pillars = [
  {
    title: "Our Vision",
    image: "/images/mec-campus-building.jpg",
    alt: "Madras Engineering College academic building",
    statement: "Curious engineers. Confident creators. Responsible changemakers.",
    detail:
      "We aim to build a campus community that leads with integrity and applies engineering thoughtfully in industry, research, entrepreneurship and society.",
  },
  {
    title: "Our Mission",
    image: "/hero-poster.webp",
    alt: "Students gathered together indoors",
    statement: "Connect what students know with what they can do.",
    detail:
      "We combine computer science fundamentals, hands-on studio sprints and product thinking so students can turn ideas into working software.",
  },
];

export default function AboutVisionMission() {
  return (
    <section id="vision-mission" aria-labelledby="vision-mission-heading" className="ab-purpose-section">
      <h2 id="vision-mission-heading">Vision &amp; Mission</h2>
      <div className="ab-purpose-grid">
        {pillars.map(({ title, image, alt, statement, detail }) => (
          <article key={title} className="ab-purpose-pillar">
            <h3><span>{title}</span></h3>
            <p className="ab-purpose-statement">{statement}</p>
            <p>{detail}</p>
            <div className="ab-purpose-photo">
              <Image src={sitePath(image)} alt={alt} fill unoptimized sizes="(max-width: 767px) 100vw, 50vw" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
