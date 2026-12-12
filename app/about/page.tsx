import AboutHero from "@/components/about/about-hero";
import AboutProfile from "@/components/about/about-profile";
import FAQSection from "@/components/ui/faq1";
import "./about.css";

export const metadata = {
  title: "About Us | Madras Engineering College",
  description:
    "Madras Engineering College (TNEA Code 1203) in Chennai brings engineering fundamentals together with hands-on projects, industry mentorship and entrepreneurship.",
};

export default function AboutPage() {
  return (
    <main className="ab-buttery-page bg-black">
      <AboutHero />
      <AboutProfile />
      <FAQSection />
    </main>
  );
}
