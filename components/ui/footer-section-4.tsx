import StudentBuiltStrip from "@/components/student-built-strip";
import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import MeadowRiseFooter, { type MeadowPaletteOverrides } from "@/components/ui/meadow-rise-footer";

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

const footerPalette: MeadowPaletteOverrides = {
  sky: ["#FFFFFF", "#FFFFFF"],
  haze: "#E7EBE2",
  glow: "#FFFFFF",
  hills: [
    ["#E1E7DC", "#D4DCD0"],
    ["#CDD7CA", "#B4C1B1"],
    ["#ABB9A7", "#879885"],
    ["#829481", "#5B6F5D"],
    ["#536955", "#384D3C"],
    ["#344A37", "#223426"],
  ],
  ground: "#172419",
  ink: "#171C16",
  sub: "#435140",
  pill: "#C6FF35",
  pillInk: "#171C16",
  text: "#FFFFFF",
  muted: "#BEC8BA",
  line: "#435140",
};

export default function Footer4() {
  return (
    <MeadowRiseFooter
      id="contact"
      className="mec-meadow-footer"
      name="Madras Engineering College"
      brandHref={sitePath("/home")}
      logo={<Image unoptimized src={sitePath("/footer-logo.png")} width={289} height={156} alt="" className="mec-footer-lockup" />}
      heading={"Take the *first step*\nwith MEC."}
      subheading="Talk to our admissions team about programs and applying."
      cta={{ label: "Contact admissions", href: sitePath("/contact-us?interest=Admissions") }}
      tagline="Build what's next with AI."
      brandDetails={(
        <ul className="mec-footer-institutions" aria-label="Affiliation and approval">
          <li>
            <span>Affiliated to</span>
            <Image unoptimized src={sitePath("/awards/anna-university.png")} alt="Anna University" width={90} height={90} />
          </li>
          <li>
            <span>Approved by</span>
            <Image unoptimized src={sitePath("/awards/aicte.png")} alt="AICTE" width={90} height={90} />
          </li>
        </ul>
      )}
      columns={columns}
      newsletter={false}
      socials={[]}
      legal={[]}
      preset="meadow"
      palette={footerPalette}
      maxWidth="1440px"
    >
      <StudentBuiltStrip />
    </MeadowRiseFooter>
  );
}
