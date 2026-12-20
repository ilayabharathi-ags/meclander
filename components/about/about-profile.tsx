import MobileListDisclosure from '@/components/ui/mobile-list-disclosure';
import Image from "next/image";
import {
  BedDouble, Briefcase, Bus, Cpu, FlaskConical, FolderOpen,
  GraduationCap, Handshake, Rocket, Trophy, Users, Utensils,
} from "lucide-react";
import { sitePath } from "@/lib/site-path";
import AwardsSection from "@/components/awards-section";
import ProgramStack from "@/components/ui/program-stack";
import StatsBand from "@/components/ui/stats-band";
import { programs } from "@/lib/programs";

const outcomes = [
  ["92%", "Pre-placement offer rate"],
  ["1,000+", "Internship opportunities"],
  ["140+", "Hiring partners"],
];

const benefits = [
  { title: "AI labs", icon: Cpu, description: "Use campus labs to practise with AI tools and test what you build." },
  { title: "Collaborative studios", icon: FlaskConical, description: "Work with classmates on prototypes, demos, and team projects." },
  { title: "Industry mentorship", icon: Handshake, description: "Get practical feedback from people working in engineering." },
  { title: "Scholarships", icon: GraduationCap, description: "Speak with admissions about merit-based and need-based support." },
  { title: "Hostel accommodation", icon: BedDouble, description: "Ask the college about campus accommodation options." },
  { title: "College transport", icon: Bus, description: "Explore college bus routes across Chennai." },
  { title: "Sports facilities", icon: Trophy, description: "Make time for sport and recreation on campus." },
  { title: "Cultural clubs", icon: Users, description: "Meet students with shared interests and take part in campus events." },
  { title: "Campus dining", icon: Utensils, description: "Get a meal between classes at the campus dining halls." },
  { title: "Internship support", icon: Briefcase, description: "Work with the placement team to explore internships and connect with employers." },
  { title: "Portfolio reviews", icon: FolderOpen, description: "Get feedback on how you present your projects to employers." },
  { title: "Student entrepreneurship", icon: Rocket, description: "Develop startup ideas, test your assumptions, and build prototypes." },
];

const teamMembers: { name: string; role: string; team: string; photo: string }[] = [
  { name: "Dr. K. Srinivasan", role: "Principal", team: "Academic Leadership", photo: "/images/teams/k-srinivasan.jpg" },
  { name: "Dr. Ilaya Bharathi", role: "Chairperson", team: "Governing Council", photo: "/images/teams/ilaya-bharathi.png" },
  { name: "Dr. Lakshmi Prabha", role: "Member", team: "Governing Council", photo: "/images/teams/lakshmi-prabha.jpg" },
  { name: "Vinoth Pandian", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-2.jpg" },
  { name: "Vivek", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-3.jpg" },
  { name: "A. G. Sambath", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-4.jpg" },
  { name: "Selva Santhi", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-5.jpg" },
  { name: "Prasad Kholli", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-6.jpg" },
  { name: "Ranjit Kumar", role: "Member", team: "Governing Council", photo: "/images/teams/placeholder-7.jpg" },
  {
    name: "Satyavathi Divadari",
    role: "Founder & CEO, CyBe Global",
    team: "Industry Mentorship",
    photo: "https://summit.cybe.global/about/people/satyavathi-divadari.webp",
  },
];

const sampleTeamMembers = [
  { name: "Abhishek Bal", photo: "https://randomuser.me/api/portraits/men/14.jpg" },
  { name: "Asmee Rajesh", photo: "https://randomuser.me/api/portraits/women/38.jpg" },
  { name: "Rahul Fernandes", photo: "https://randomuser.me/api/portraits/men/58.jpg" },
  { name: "Ryan Adiga", photo: "https://randomuser.me/api/portraits/men/75.jpg" },
  { name: "Deeksha Kumari", photo: "https://randomuser.me/api/portraits/women/16.jpg" },
  { name: "Raunak Gatty", photo: "https://randomuser.me/api/portraits/men/15.jpg" },
  { name: "Divyesh Bhoja", photo: "https://randomuser.me/api/portraits/men/77.jpg" },
  { name: "Shwetha Acharya", photo: "https://randomuser.me/api/portraits/women/10.jpg" },
  { name: "Deeksha Bal", photo: "https://randomuser.me/api/portraits/women/55.jpg" },
  { name: "Sumana Nair", photo: "https://randomuser.me/api/portraits/women/84.jpg" },
  { name: "Lavanya Bhardwaj", photo: "https://randomuser.me/api/portraits/women/90.jpg" },
  { name: "Arnav Saldanha", photo: "https://randomuser.me/api/portraits/men/92.jpg" },
  { name: "Nisha Bharanya", photo: "https://randomuser.me/api/portraits/women/52.jpg" },
  { name: "Aayushi Saniel", photo: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Meera Shukla", photo: "https://randomuser.me/api/portraits/women/79.jpg" },
  { name: "Pratyush Chatterjee", photo: "https://randomuser.me/api/portraits/men/58.jpg" },
  { name: "Shambhavi Sheikh", photo: "https://randomuser.me/api/portraits/women/10.jpg" },
  { name: "Girish Saha", photo: "https://randomuser.me/api/portraits/men/97.jpg" },
  { name: "Prakruthi Prabhakaran", photo: "https://randomuser.me/api/portraits/women/40.jpg" },
  { name: "Jayaraj Shah", photo: "https://randomuser.me/api/portraits/men/79.jpg" },
  { name: "Dinella Uchil", photo: "https://randomuser.me/api/portraits/women/87.jpg" },
  { name: "Hredhaan Kamath", photo: "https://randomuser.me/api/portraits/men/56.jpg" },
  { name: "Hredhaan Acharya", photo: "https://randomuser.me/api/portraits/men/31.jpg" },
  { name: "Vishishta Shetty", photo: "https://randomuser.me/api/portraits/women/73.jpg" },
  { name: "Dhanush Vernekar", photo: "https://randomuser.me/api/portraits/men/6.jpg" },
].map((member) => ({
  ...member,
  role: "Sample profile",
  team: "",
}));

export default function AboutProfile() {
  return (
    <div className="ab-profile">
      <StatsBand
        id="student-achievement"
        eyebrow="MEC in Numbers"
        title={<>Small by Design. <span className="ab-heading-accent">Big on Ambition.</span></>}
        description="Explore MEC’s engineering programs and the internship and placement opportunities available to students."
        stats={[
          { value: String(programs.length), label: "Engineering programs", detail: "Undergraduate degree options" },
          { value: outcomes[0][0], label: outcomes[0][1], detail: "Offers ahead of final placements" },
          { value: outcomes[1][0], label: outcomes[1][1], detail: "Learning through industry experience" },
          { value: outcomes[2][0], label: outcomes[2][1], detail: "Employers in the placement network" },
          { value: "4", label: "Years of study", detail: "Undergraduate engineering journey" },
          { value: "200+", label: "Hours of hands-on AI learning", detail: "Practical learning and product sprints" },
          { value: "1", label: "University affiliation", detail: "Anna University, Chennai" },
          { value: "1", label: "Regulatory approval", detail: "All India Council for Technical Education" },
        ]}
      />

      <AwardsSection variant="home" id="achievements-accreditations" />

      <section className="mec-light-section" id="teams" aria-labelledby="teams-title">
        <div className="ab-profile-wrap mec-container">
          <header className="ab-team-heading">
            <p className="ab-eyebrow">Leadership &amp; Mentors</p>
            <h2 id="teams-title"><span className="ab-heading-accent">Teams</span></h2>
            <p>Meet the academic leaders, council members, and industry mentors who support students at MEC. Some profiles use stock portraits.</p>
          </header>
          <MobileListDisclosure label="team members">
            <ul className="ab-team-directory">
              {[...teamMembers, ...sampleTeamMembers].map(({ name, role, team, photo }, index) => (
                <li key={name} className="ab-team-person" data-extra-item={index >= 4 ? '' : undefined}>
                  <Image className="ab-team-avatar" src={sitePath(photo)} alt="" width={72} height={72} unoptimized />
                  <h3>{name}</h3>
                  <p>{role}{team && ` · ${team}`}</p>
                </li>
              ))}
            </ul>
          </MobileListDisclosure>
        </div>
      </section>
      <ProgramStack eyebrow="Our Programs" heading={<>Job <span className="ab-heading-accent">Listing</span></>} sectionId="job-openings" />
      <section id="perks-and-benefits" aria-labelledby="perks-and-benefits-title">
        <div className="ab-profile-wrap mec-container ab-benefits">
          <header>
            <p className="ab-eyebrow">Campus Facilities</p>
            <h2 id="perks-and-benefits-title">Perks &amp; <span className="ab-heading-accent">Benefits</span></h2>
            <p>Explore the facilities and support available to MEC students.</p>
          </header>
          <ul className="ab-benefits-grid">
            {benefits.map(({ title, icon: Icon, description }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={26} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
