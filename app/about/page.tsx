import { sitePath } from '@/lib/site-path';
import TeamSectionHeading from "@/components/ui/team-section-heading";
import { TechnologyLogoCloud } from "@/components/ui/technology-logo-cloud";
import { FAQSection } from "@/components/ui/faq-section-shadcnui";
import Testimonial3 from "@/components/ui/testimonial-section-3";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
import StatsBentoSummary from "@/components/ui/stats-bento-summary";
import AboutVideoSection from '@/components/about-video-section';
import TeamPortraits from "@/components/ui/team";
import AwardsSection from "@/components/awards-section";
import Link from 'next/link';
import Image from 'next/image';
import HeroSection from '@/components/ui/hero-section';
import '@/components/interior-pages.css';
import { ArrowUpRight } from 'lucide-react';
import './about.css';

export const metadata = { title: 'About | Madras Engineering College' };

export default function AboutPage() {
  return <main className="pt-24"><div className="mec-interior"><div className="mec-about">
    <section className="ab-intro ab-container" aria-labelledby="about-title">
      <div className="ab-intro-layout">
        <div className="ab-intro-copy">
          <h1 id="about-title">Big ideas.<br />Real possibilities.<br /><em>Your beginning.</em></h1>
          <p className="ab-intro-description">A place to ask better questions, build with purpose and discover the engineer you can become.</p>
          <div className="ab-actions"><Link className="ab-button" href="/programs">Explore MEC <ArrowUpRight /></Link><Link className="ab-link" href="#team-portraits">Meet our team <ArrowUpRight /></Link></div>
        </div>
        <figure className="ab-intro-visual">
          <Image unoptimized width={2898} height={1918} src={sitePath("/hero-poster.webp")} alt="The Madras Engineering College student community together on campus" fetchPriority="high" />
          <figcaption><span>THIS IS MEC</span><strong>Many minds.<br />One place to grow.</strong></figcaption>
          <span className="ab-intro-photo-label">Learning starts with people.</span>
        </figure>
      </div>
    </section>

    </div></div>
    <section id="about-logo-cloud" aria-labelledby="about-logo-cloud-heading" className="overflow-hidden bg-white px-[var(--mec-page-gutter)] py-16 md:py-20">
      <div className="relative mx-auto max-w-6xl">
        <TeamSectionHeading id="about-logo-cloud-heading" description="Companies shaping technology." />
        <TechnologyLogoCloud />
        <dl aria-label="Placement statistics" className="mt-8 grid grid-cols-2 border-l border-t border-neutral-200 md:grid-cols-4">
          {[
            { label: "Companies hiring", value: "100+" },
            { label: "Average offer", value: "₹8 LPA*" },
            { label: "Highest offer", value: "Pending" },
            { label: "Placement rate", value: "Pending" },
          ].map(({ label, value }) => (
            <div key={label} className="flex min-h-28 flex-col items-center justify-center gap-2 border-b border-r border-neutral-200 px-3 py-5 text-center odd:bg-neutral-100">
              <dt className="text-sm text-neutral-600">{label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-neutral-950">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <HeroSection applyHref="/contact-us?interest=Admissions" brochureHref="/home#brochure" />
    <div className="mec-interior"><div className="mec-about">

    <section className="ab-container ab-section ab-purpose-editorial" id="mission-vision" aria-labelledby="purpose-title">
      <div className="ab-purpose-heading"><p className="ab-kicker">01 / OUR PURPOSE</p><h2 id="purpose-title">A belief worth<br />building on.</h2><span className="ab-purpose-drawing" aria-hidden="true">↗</span></div>
      <div className="ab-purpose-statements"><article><h3>Our mission</h3><p>Connect what students <em>know</em> with what they can <em>do.</em></p><div>Through practical experience, engineering fundamentals and product thinking, we aim to develop the skills, confidence and judgment to turn ideas into meaningful work.</div></article><article><h3>Our vision</h3><p>Curious engineers.<br />Confident creators.<br /><em>Responsible changemakers.</em></p><div>A community that leads with integrity and uses technology to make a positive difference — in a career, in a team and in the world.</div></article></div>
    </section>

    </div></div>
    <TeamPortraits />
    <AwardsSection />
    <div className="mec-interior"><div className="mec-about">

    <section className="ab-container ab-final" aria-labelledby="next-title"><div><p className="ab-kicker">COME MEET MEC</p><h2 id="next-title">Let’s talk about<br />your next chapter.</h2><p>Ask your questions. Explore your options. Find your starting point.</p><div className="ab-actions"><Link className="ab-button" href="/contact-us">Start a conversation <ArrowUpRight /></Link><Link className="ab-link" href="/contact-us#campus-location-heading">Plan a campus visit <ArrowUpRight /></Link></div></div></section>
  </div></div><AboutVideoSection /><StatsBentoSummary /><LetsWorkTogether />
    <Testimonial3 />
    <FAQSection />
  </main>;
}
