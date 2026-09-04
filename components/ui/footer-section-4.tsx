"use client";

import { motion, type Variants } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "B.Tech CSE & AI", href: "#programs" },
      { label: "Curriculum", href: "#curriculum" },
      { label: "HustleX Sprint", href: "#curriculum" },
      { label: "Internships", href: "#outcomes" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Apply Now", href: "#apply" },
      { label: "Download Brochure", href: "#brochure" },
      { label: "Scholarships", href: "#faq" },
      { label: "Admissions FAQ", href: "#faq" },
    ],
  },
  {
    title: "MEC",
    links: [
      { label: "About", href: "#about" },
      { label: "Life at MEC", href: "#campus" },
      { label: "Industry Network", href: "#outcomes" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "YouTube", href: "#" },
      { label: "WhatsApp", href: "https://wa.me/917002080020" },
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
    <footer id="contact" className="!bg-white py-12 font-sans !text-neutral-950">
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

            <div className="relative z-10 flex items-center gap-4">
              <img src="/mec-shield.png" alt="MEC crest" className="h-20 w-auto shrink-0 object-contain md:h-24" />
              <div className="whitespace-nowrap text-sm font-black uppercase tracking-[-0.025em] sm:text-base lg:text-lg">Madras Engineering College</div>
            </div>

            <div className="relative z-10">
              <h2 className="max-w-sm text-3xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-4xl">Build what&apos;s next with AI.</h2>
              <div className="mt-7 flex gap-3">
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
                      <li key={link.label}><a href={link.href} className="text-sm text-neutral-500 transition hover:text-neutral-950">{link.label}</a></li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            <div className="mt-14 grid gap-8 border-t border-neutral-200 pt-8 lg:grid-cols-[1fr_1.15fr]">
              <div className="space-y-3 text-sm text-neutral-600">
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0" />Chennai, Tamil Nadu, India</p>
                <a href="tel:+917002080020" className="flex items-center gap-3 transition hover:text-black"><Phone className="size-4" />+91 70020 80020</a>
                <a href="mailto:admissions@madrascollege.ac.in" className="flex items-center gap-3 transition hover:text-black"><Mail className="size-4" />admissions@madrascollege.ac.in</a>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Admissions updates</h3>
                <p className="mt-2 text-sm text-neutral-500">Receive application dates, program news and campus updates.</p>
                <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
                  <label className="sr-only" htmlFor="footer-email">Email address</label>
                  <input id="footer-email" type="email" required placeholder="Enter your email" className="min-h-11 min-w-0 flex-1 rounded-lg border border-neutral-300 px-4 text-sm outline-none focus:border-neutral-950" />
                  <button type="submit" className="min-h-11 rounded-lg bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800">Subscribe</button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
