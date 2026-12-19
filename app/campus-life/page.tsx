import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import StatsBento from '@/components/ui/stats-bento';
import { CampusDiningSections } from '@/components/campus-life/campus-dining-sections';
import { ParallaxComponent } from '@/components/ui/parallax-scrolling';
import IntegrationsSection from '@/components/ui/integrations-5';
import { ColorfulCampusBridge } from '@/components/campus-life/colorful-campus-bridge';
import { CampusStoryShowcase } from '@/components/ui/interactive-scrolling-story-component';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import FAQSection from '@/components/ui/faq1';
import { sitePath } from '@/lib/site-path';

export const metadata = pageMetadata({
  path: '/campus-life',
  title: 'Campus Life at Madras Engineering College, Chennai',
  description: 'Explore student life at Madras Engineering College in Chennai, including technical clubs, cultural events, sports, dining and campus activities.',
});

export default function Page() {
  return (
    <main className="campus-minimal-page">
      <JsonLd data={[
        webPageJsonLd({
          path: '/campus-life',
          title: 'Campus Life at Madras Engineering College, Chennai',
          description: 'Explore student life at Madras Engineering College in Chennai, including technical clubs, cultural events, sports, dining and campus activities.',
        }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/home' },
          { name: 'Campus Life', path: '/campus-life' },
        ]),
      ]} />
      <ParallaxComponent />
      <IntegrationsSection />
      <CampusStoryShowcase />
      <ColorfulCampusBridge />
      <CampusDiningSections />
      <div id="campus-culturals" className="mec-wide-layout">
        <StatsBento label="Culturals & Fun" startupProfiles />
      </div>
      <CareerNextStepCta programsHref={sitePath("/programs")} admissionsHref={sitePath("/contact-us?interest=Campus+Life")} />
      <FAQSection />
    </main>
  );
}
