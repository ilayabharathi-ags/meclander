import StudentBuiltStrip from "@/components/student-built-strip";
import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import MeadowRiseFooter, { type MeadowPaletteOverrides } from "@/components/ui/meadow-rise-footer";

const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "All Programs", href: "/programs" },
      { label: "Computer Science & Engineering", href: "/programs/be-computer-science-engineering" },
      { label: "Information Technology", href: "/programs/btech-information-technology-it" },
      { label: "AI & Data Science", href: "/programs/btech-artificial-intelligence-data-science-aids" },
      { label: "AI & Machine Learning", href: "/programs/be-computer-science-engineering-aiml" },
      { label: "Cyber Security", href: "/programs/be-computer-science-engineering-cyber-security" },
      { label: "Computer Science & Business Systems", href: "/programs/be-computer-science-business-systems-csbs" },
    ],
  },
  {
    title: "MEC",
    links: [
      { label: "Home", href: "/home" },
      { label: "About Us", href: "/about" },
      { label: "Campus Life", href: "/campus-life" },
      { label: "Study Abroad", href: "/study-abroad" },
      { label: "Admissions", href: "/contact-us?interest=Admissions" },
      { label: "Frequently Asked Questions", href: "/home#faq" },
      { label: "Mandatory Disclosure", href: "https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" },
      { label: "Contact Us", href: "/contact-us" },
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
  ink: "#3a3c40",
  sub: "#52555a",
  pill: "#C6FF35",
  pillInk: "#2c2e31",
  text: "#FFFFFF",
  muted: "#FFFFFF",
  line: "#435140",
};

export default function Footer4() {
  return (
    <MeadowRiseFooter
      id="contact"
      className="mec-meadow-footer"
      name="Madras Engineering College"
      brandHref={sitePath("/home")}
      logo={
        <span className="mec-footer-lockup-brand" aria-hidden="true">
          <Image unoptimized src={sitePath("/mec-shield.png")} width={73} height={100} alt="" className="mec-footer-lockup-shield" />
          <span className="mec-footer-lockup-wordmark">
            <strong>Madras</strong>
            <span>Engineering College</span>
          </span>
        </span>
      }
      heading={"Take the *first step*\nwith MEC."}
      subheading="Talk to our admissions team about programs and applying."
      cta={{ label: "Contact admissions", href: sitePath("/contact-us?interest=Admissions") }}
      tagline=""
      brandDetails={(
        <>
          <ul className="mec-footer-institutions" aria-label="Affiliation and approval">
            <li>
              <span>Affiliated to</span>
              <Image unoptimized src={sitePath("/awards/anna-university.png")} alt="Anna University" width={90} height={90} />
            </li>
            <li>
              <span>Approved by</span>
              <Image unoptimized src={sitePath("/awards/aicte.webp")} alt="AICTE" width={90} height={90} />
            </li>
          </ul>
          <div className="mec-footer-meta">
            <span>Tambaram Road, Vellarai, Chennai – 602105</span>
            <a href="tel:+917002080020">+91 70020 80020</a>
          </div>
        </>
      )}
      columns={columns}
      newsletter={false}
      socials={[]}
      legal={[]}
      preset="meadow"
      palette={footerPalette}
      height="auto"
      contentClassName="mec-container"
    >
      <StudentBuiltStrip />
    </MeadowRiseFooter>
  );
}
