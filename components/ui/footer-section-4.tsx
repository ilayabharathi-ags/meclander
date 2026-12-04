import StudentBuiltStrip from "@/components/student-built-strip";
import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";

const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "Computer Science & Engineering", href: "https://www.madrascollege.ac.in/be-computer-science-engineering" },
      { label: "Information Technology", href: "https://www.madrascollege.ac.in/btech-information-technology" },
      { label: "AI & Data Science", href: "https://www.madrascollege.ac.in/btech-artificial-intelligence-data-science" },
      { label: "AI & Machine Learning", href: "https://www.madrascollege.ac.in/be-cse-artificial-intelligence-machine-learning" },
      { label: "Cyber Security", href: "https://www.madrascollege.ac.in/be-cse-cyber-security" },
      { label: "CS + BS", href: "https://www.madrascollege.ac.in/be-computer-science-business-systems" },
      { label: "Curriculum", href: "/home#curriculum" },
      { label: "HustleX Sprint", href: "/home#curriculum" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Contact admissions", href: "/contact-us?interest=Admissions" },
      { label: "Download Brochure", href: "/home#brochure" },
      { label: "Ask about applying", href: "/contact-us?interest=Admissions" },
      { label: "Eligibility", href: "/home#faq" },
      { label: "Fees", href: "/home#faq" },
      { label: "Scholarships", href: "/home#faq" },
      { label: "Education Loans", href: "/home#faq" },
      { label: "Admissions FAQ", href: "/home#faq" },
    ],
  },
  {
    title: "MEC",
    links: [
      { label: "About", href: "/about" },
      { label: "Life at MEC", href: "/campus-life" },
      { label: "Industry Network", href: "/placements" },
      { label: "Internships", href: "/placements" },
      { label: "Placement Readiness", href: "/placements" },
      { label: "Startup++", href: "/startup" },
      { label: "Student Stories", href: "/campus-life" },
      { label: "Study Abroad", href: "/study-abroad" },
      { label: "Contact", href: "/contact-us" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Campus Tour", href: "/campus-life" },
      { label: "Student Life", href: "/campus-life" },
      { label: "Career Outcomes", href: "/placements" },
      { label: "Industry Partners", href: "/placements" },
      { label: "Frequently Asked Questions", href: "/home#faq" },
      { label: "Mandatory Disclosure", href: "https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" },
      { label: "Campus Security Audit", href: "https://www.madrascollege.ac.in/campus-security-audit.pdf" },
      { label: "Visit MEC", href: "https://www.google.com/maps/place/Madras+Engineering+College/@12.9277504,79.9926235,18z" },
    ],
  },
];

const columns = footerLinks.map(({ title, links }) => ({
  title,
  links: links.map(({ label, href }) => ({ label, href: sitePath(href) })),
}));

export default function Footer4() {
  return (
    <MeadowRiseFooter
      id="contact"
      name="Madras Engineering College"
      brandHref={sitePath("/home")}
      logo={<Image unoptimized src={sitePath("/mec-shield.png")} width={30} height={41} alt="" className="brightness-0 invert" />}
      heading={"Take the *first step*\nwith MEC."}
      subheading="Talk to our admissions team about programs and applying."
      cta={{ label: "Contact admissions", href: sitePath("/contact-us?interest=Admissions") }}
      tagline="Build what's next with AI."
      columns={columns}
      newsletter={false}
      socials={[]}
      legal={[]}
      maxWidth="1440px"
    >
      <StudentBuiltStrip />
    </MeadowRiseFooter>
  );
}
