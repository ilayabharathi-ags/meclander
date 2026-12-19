import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import AboutPurpose from "@/components/about/about-purpose";
import AboutProfile from "@/components/about/about-profile";
import { ColorfulCampusBridge } from "@/components/campus-life/colorful-campus-bridge";
import CareerNextStepCta from "@/components/ui/career-next-step-cta";
import FAQSection from "@/components/ui/faq1";
import { sitePath } from "@/lib/site-path";
import "./about.css";

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Madras Engineering College | Chennai',
  description: 'Get to know Madras Engineering College in Chennai, its approach to engineering education, projects, industry mentorship and entrepreneurship.',
});

export default function AboutPage() {
  return (
    <main className="ab-buttery-page bg-black">
      <JsonLd data={[
        webPageJsonLd({
          path: '/about',
          title: 'About Madras Engineering College | Chennai',
          description: 'Get to know Madras Engineering College in Chennai, its approach to engineering education, projects, industry mentorship and entrepreneurship.',
          type: 'AboutPage',
        }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/home' },
          { name: 'About Us', path: '/about' },
        ]),
      ]} />
      <AboutPurpose />
      <ColorfulCampusBridge />
      <AboutProfile />
      <CareerNextStepCta
        programsHref={sitePath("/programs")}
        admissionsHref={sitePath("/contact-us?interest=Admissions")}
      />
      <FAQSection />
    </main>
  );
}
