import AboutHero from "@/components/about/about-hero";
import AboutVisionMission from "@/components/about/about-vision-mission";
import AboutLeadership from "@/components/about/about-leadership";
import AboutMilestones from "@/components/about/about-milestones";
import AboutInfrastructure from "@/components/about/about-infrastructure";
import AboutAcademicExcellence from "@/components/about/about-academic-excellence";
import AwardsSection from "@/components/awards-section";
import AboutCampusLife from "@/components/about/about-campus-life";
import "./about.css";

export const metadata = {
  title: "About Us | Madras Engineering College",
  description:
    "Madras Engineering College (TNEA Code 1203) — institutional profile, vision & mission, leadership, milestones, infrastructure, academic excellence, accreditations, and campus life.",
};

export default function AboutPage() {
  return (
    <main className="ab-buttery-page bg-black">
      <AboutHero />
      <AboutVisionMission />
      <AboutLeadership />
      <AboutMilestones />
      <AboutInfrastructure />
      <AboutAcademicExcellence />
      <AwardsSection variant="home" id="achievements-accreditations" />
      <AboutCampusLife />
    </main>
  );
}
