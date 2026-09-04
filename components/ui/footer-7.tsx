import type { ReactElement } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

interface Footer7Props {
  logo?: { url: string; src: string; alt: string; title: string };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{ name: string; href: string }>;
}

const defaultSections = [
  {
    title: "Programs",
    links: [
      { name: "CSE", href: "#programs" },
      { name: "AI + Data Science", href: "#programs" },
      { name: "AI + Machine Learning", href: "#programs" },
      { name: "Cyber Security", href: "#programs" },
    ],
  },
  {
    title: "College",
    links: [
      { name: "About MEC", href: "#" },
      { name: "Placements", href: "#" },
      { name: "Startup++", href: "#" },
      { name: "Life @ MEC", href: "#" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { name: "Apply Now", href: "https://admissions.madrascollege.ac.in/" },
      { name: "Eligibility", href: "#" },
      { name: "Scholarships", href: "#" },
      { name: "Contact", href: "mailto:info@madrascollege.ac.in" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Mandatory Disclosure", href: "https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" },
      { name: "Campus Security Audit", href: "https://www.madrascollege.ac.in/campus-security-audit.pdf" },
      { name: "News & Events", href: "#" },
      { name: "Student Resources", href: "#" },
    ],
  },
  {
    title: "Student Life",
    links: [
      { name: "Campus Experience", href: "#" },
      { name: "Clubs & Communities", href: "#" },
      { name: "Events", href: "#" },
      { name: "Alumni", href: "#" },
    ],
  },
];

const defaultSocialLinks = [
  { icon: <FaInstagram className="size-5" />, href: "https://www.instagram.com/madras.engineering.college", label: "Instagram" },
  { icon: <FaFacebook className="size-5" />, href: "https://www.facebook.com/people/Madras-Engineering-College/61582431942242/", label: "Facebook" },
  { icon: <FaYoutube className="size-5" />, href: "https://www.youtube.com/@MadrasEngineeringCollege", label: "YouTube" },
  { icon: <FaLinkedin className="size-5" />, href: "https://www.linkedin.com/school/madras-engineering-college", label: "LinkedIn" },
];

const defaultLegalLinks = [
  { name: "Mandatory Disclosure", href: "https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" },
  { name: "Campus Security Audit", href: "https://www.madrascollege.ac.in/campus-security-audit.pdf" },
];

export const Footer7 = ({
  logo = {
    url: "#top",
    src: "/mec-shield.png",
    alt: "Madras Engineering College crest",
    title: "Madras Engineering College",
  },
  sections = defaultSections,
  description = "AI-native engineering education built around ambitious projects, industry mentors and outcomes that matter.",
  socialLinks = defaultSocialLinks,
  copyright = "© 2026 Madras Engineering College. All rights reserved.",
  legalLinks = defaultLegalLinks,
}: Footer7Props) => {
  return (
    <footer className="bg-white py-24 text-[#11110f]">
      <div className="mec-footer-inner">
        <div className="grid w-full gap-12 lg:grid-cols-[minmax(280px,1.4fr)_minmax(0,4.6fr)] lg:items-start lg:gap-10 lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            <div className="flex items-center gap-3 lg:justify-start">
              <a href={logo.url}>
                <img src={logo.src} alt={logo.alt} title={logo.title} className="h-10 w-auto brightness-0 invert" />
              </a>
              <h2 className="text-lg font-black uppercase tracking-[-.035em] lg:whitespace-nowrap">{logo.title}</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
            <ul className="flex items-center space-x-6 text-muted-foreground">
              {socialLinks.map((social) => (
                <li key={social.label} className="font-medium transition-colors hover:text-primary">
                  <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>{social.icon}</a>
                </li>
              ))}
            </ul>
            <address className="text-sm not-italic leading-6 text-muted-foreground">
              Tambaram Road, Vellarai, Tamil Nadu 602105<br />
              <a href="tel:+917002080020" className="mt-2 inline-block text-[22px] font-normal text-white transition-colors hover:text-primary">+91 70020 80020</a>
            </address>
          </div>

          <div className="grid w-full gap-y-8 sm:grid-cols-2 lg:grid-cols-[repeat(5,max-content)] lg:justify-end lg:gap-x-14 xl:gap-x-20">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {section.links.map((link) => (
                    <li key={link.name} className="font-medium transition-colors hover:text-primary lg:whitespace-nowrap">
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 py-7 text-xs font-medium text-muted-foreground md:flex-row md:items-center md:text-left">
          <p className="order-2 md:order-1">{copyright}</p>
          <ul className="order-1 flex flex-col gap-2 md:order-2 md:flex-row md:gap-6">
            {legalLinks.map((link) => (
              <li key={link.name} className="transition-colors hover:text-primary">
                <a href={link.href} target="_blank" rel="noreferrer">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer7;
