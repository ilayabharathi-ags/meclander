import { Header1 } from '@/components/ui/header';
import { FAQSection } from '@/components/ui/faq-section-shadcnui';
import { TestimonialsSection } from '@/components/ui/testimonials-6';
import HeroSection from '@/components/ui/hero-section';
import ProgramStack from '@/components/ui/program-stack';
import StatsBento from '@/components/ui/stats-bento';
import TableSubscriptions from '@/components/ui/table-subscriptions';
import ExperienceGap from '@/components/ui/experience-gap';
import { Stats } from '@/components/ui/statistics-card';
import { ElasticGallery } from '@/components/ui/elastic-gallery';
import ProgramUpdates from '@/components/ui/v-accordion-10';
import { ScrollingFeatureShowcase } from '@/components/ui/interactive-scrolling-story-component';
import MecIntegrationShowcase from '@/components/ui/integration-showcase';
import StackFeatureSection from '@/components/ui/stack-feature-section';
import FeatureSections from '@/components/ui/feature-sections';
import Footer4 from '@/components/ui/footer-section-4';
import { ArrowRight, Check, Download, Landmark, MessageCircle, Phone, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <main className="mec-landing min-h-screen">
      <Header1 />
      <section className="mec-hero-background" aria-label="Madras Engineering College community">
        <div className="mec-hero-content">
          <div className="mec-hero-badges">
            <span className="mec-yc-badge">Backed by <b>Y</b> <strong>Y Combinator</strong></span>
            <span><ShieldCheck /> AICTE Approved</span>
            <span><Landmark /> UGC Recognised</span>
          </div>

          <h1>India&apos;s<br />First AI-Native<br />B.Tech in CSE &amp; AI</h1>
          <p className="mec-hero-subtitle">Learn from engineers who&apos;ve built real systems at</p>

          <div className="mec-company-row" aria-label="Industry experience from">
            <strong>Google</strong><strong>▦ Microsoft</strong><strong>amazon</strong><strong>∞ Meta</strong><strong>▲ Adobe</strong>
          </div>

          <div className="mec-hero-actions">
            <a className="mec-hero-apply" href="#apply">Apply Now <ArrowRight /></a>
            <a className="mec-hero-brochure" href="#brochure"><Download /> Download Brochure</a>
          </div>

          <div className="mec-hero-meta">
            <span><Check /> Joined by <strong>41,199+ aspirants</strong> this batch</span>
            <span><i /> Apply by <strong>1 September 2026</strong></span>
          </div>
        </div>
        <div className="mec-hero-side-image">
          <img src="/hero-poster.webp" alt="Madras Engineering College student community" />
        </div>
      </section>
      <StatsBento />
      <HeroSection />
      <section className="bg-white px-[var(--mec-page-gutter)] pb-12 pt-24 text-center text-neutral-950">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          HustleX Sprint
        </p>
        <h2 className="mx-auto max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-6xl">
          Anna University Roots.<br />AI-Native Thinking.
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base font-normal leading-relaxed text-neutral-600 md:text-lg">
          From strong foundations to AI-driven execution, fueling next-gen thinking. Build and scale what&apos;s next with future-ready tech.
        </p>
      </section>
      <section className="bg-white px-[var(--mec-page-gutter)] pb-24 pt-0 text-neutral-950">
        <div className="mx-auto w-full max-w-6xl">
          <TableSubscriptions />
        </div>
      </section>
      <FAQSection />
      <TestimonialsSection />
      <ProgramStack />
      <section className="bg-white px-[var(--mec-page-gutter)] pb-24 text-white">
        <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-black">
          <img
            src="/hero-poster.webp"
            alt="Madras Engineering College student community"
            className="absolute inset-y-0 left-0 h-full w-full object-cover object-center md:w-[68%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.72)_50%,#000_68%,#000_100%)]" />
          <div className="relative z-10 ml-auto flex min-h-[360px] max-w-2xl flex-col items-start justify-center p-8 md:p-14">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
              Admissions 2026
            </p>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl">
              Build what&apos;s next with AI.
            </h2>
            <a className="mec-hero-apply mt-8" href="#apply">
              Apply Now <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <Stats />
      <ExperienceGap />
      <ScrollingFeatureShowcase />
      <ElasticGallery />
      <ProgramUpdates />
      <MecIntegrationShowcase />
      <StackFeatureSection />
      <FeatureSections />
      <Footer4 />
      <a
        className="mec-whatsapp"
        href="https://wa.me/917002080020"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Madras Engineering College on WhatsApp"
      >
        <MessageCircle className="mec-whatsapp-bubble" />
        <Phone className="mec-whatsapp-phone" />
        <i aria-hidden="true" />
      </a>
    </main>
  );
}
