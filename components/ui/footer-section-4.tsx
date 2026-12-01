"use client";

import { sitePath } from '@/lib/site-path';
import { motion, type Variants } from "framer-motion";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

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

export default function Footer4() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <footer id="contact" className="!bg-white py-12 font-sans !text-neutral-950 md:py-16">
      <motion.div
        className="mx-auto max-w-none"
        style={{ width: "calc(100% - (2 * var(--mec-page-gutter)))" }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="flex flex-col gap-4 md:flex-row">
          <motion.div className="relative flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-lime-300 p-8 md:min-h-[600px] md:w-1/3 md:p-10" variants={itemVariants}>
            <svg className="pointer-events-none absolute inset-0 size-full opacity-[0.12] mix-blend-multiply" aria-hidden="true">
              <filter id="mec-footer-noise"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch" /></filter>
              <rect width="100%" height="100%" filter="url(#mec-footer-noise)" />
            </svg>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-3 whitespace-nowrap uppercase leading-none tracking-[-0.035em]">
                <img
                  src={sitePath("/mec-shield.png")}
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-auto shrink-0 object-contain lg:h-14"
                />
                <p className="text-[clamp(15px,1.8vw,25px)] font-light">
                  <strong className="font-black">Madras</strong>{" "}
                  Engineering College
                </p>
              </div>

            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <h2 className="max-w-sm text-3xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-4xl">Build what&apos;s next with AI.</h2>
              <div className="mt-7 flex justify-center gap-3">
                {[FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, index) => (
                  <a key={index} href="#" aria-label={["Instagram", "LinkedIn", "YouTube"][index]} className="grid size-10 place-items-center rounded-full bg-black/10 transition hover:bg-black hover:text-white"><Icon className="size-4" /></a>
                ))}
              </div>
              <p className="mt-8 text-xs text-black/55">© {new Date().getFullYear()} Madras Engineering College. All rights reserved.</p>
            </div>
          </motion.div>

          <motion.div className="flex min-h-[600px] w-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-8 md:w-2/3 md:p-12" variants={itemVariants}>
            <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
              {footerLinks.map((section) => (
                <nav key={section.title} aria-label={section.title}>
                  <h3 className="text-sm font-semibold text-neutral-950">{section.title}</h3>
                  <ul className="mt-6 space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}><a href={sitePath(link.href)} className="break-words text-sm text-neutral-500 transition hover:text-neutral-950">{link.label}</a></li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            <div className="mt-14">
              <p className="-mb-5 mt-10 whitespace-nowrap text-center text-[clamp(1.85rem,6.2vw,7rem)] font-semibold leading-none tracking-[-0.04em] text-neutral-200 md:-mb-7">
                Learn. Lead. Level Up.
              </p>
            </div>

          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
