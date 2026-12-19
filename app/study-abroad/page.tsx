import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import StudyAbroad from '@/components/study-abroad/study-abroad';
import StudyTestimonials from '@/components/study-abroad/study-testimonials';
import { Feature } from '@/components/ui/feature';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import { sitePath } from '@/lib/site-path';

export const metadata = pageMetadata({
  path: '/study-abroad',
  title: 'Study Abroad Guidance | Madras Engineering College, Chennai',
  description: 'Explore international higher studies, compare destinations, and plan your next academic chapter with Madras Engineering College.',
});
export default function Page() {
  return (
    <>
      <JsonLd data={[
        webPageJsonLd({
          path: '/study-abroad',
          title: 'Study Abroad Guidance | Madras Engineering College, Chennai',
          description: 'Explore international higher studies, compare destinations, and plan your next academic chapter with Madras Engineering College.',
        }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/home' },
          { name: 'Study Abroad', path: '/study-abroad' },
        ]),
      ]} />
      <StudyAbroad /><StudyTestimonials /><Feature /><CareerNextStepCta programsHref={sitePath("/programs")} admissionsHref={sitePath("/contact-us?interest=Study+Abroad")} />
    </>
  );
}
