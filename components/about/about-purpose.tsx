import Image from "next/image";
import { sitePath } from "@/lib/site-path";

export default function AboutPurpose() {
  return (
    <section id="purpose" className="mec-wide-layout" aria-labelledby="purpose-title">
      <div className="ab-editorial-purpose mec-container">
        <header className="ab-editorial-intro">
          <h1 id="purpose-title">Dare<br />Mighty<br />Things</h1>
          <p>At Madras Engineering College, students turn classroom concepts into working projects through labs, studio work, and feedback from practitioners.</p>
        </header>
        <Image className="ab-editorial-students" src={sitePath("/images/about-indian-college-students.webp")} alt="Two Indian college students jumping in the air" width={1137} height={1383} sizes="(max-width: 767px) 100vw, 40vw" loading="eager" fetchPriority="high" />
        <div className="ab-editorial-experience">
          <h2>What defines the MEC experience?</h2>
          <p>Students build a grounding in engineering, then apply it in teams. They test prototypes, explain their decisions, and use feedback to improve their work.</p>
        </div>
        <div className="ab-editorial-statement">
          <svg viewBox="0 0 96 110" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4Q19 8 32 16m-11 2 11-2-2-7M66 10q14 11 23 25m-9-1 9 1 1-8M1 108q15-1 28-8m-8-2 8 2-4 7" />
          </svg>
          <h2>Our Purpose</h2>
          <p>We exist to create a better future for all by challenging our community to make an impact that matters.</p>
        </div>
      </div>
    </section>
  );
}
