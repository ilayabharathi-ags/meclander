"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Integration {
  name: string;
  description: string;
  iconSrc: string;
}

export interface IntegrationShowcaseProps {
  title: string;
  subtitle: string;
  illustrationSrc: string;
  illustrationAlt: string;
  integrations: Integration[];
  className?: string;
}

function HighlightedTitle({ text }: { text: string }) {
  const parts = text.split("~");
  return (
    <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950 md:text-6xl">
      {parts.map((part, index) => index === 1 ? (
        <span key={`${part}-${index}`} className="relative whitespace-nowrap">
          <span className="relative z-10">{part}</span>
          <svg aria-hidden="true" viewBox="0 0 418 42" className="absolute -bottom-1.5 left-0 h-3 w-full text-lime-300" preserveAspectRatio="none">
            <path d="M2 25C83 3 170 4 251 19c59 11 107 17 165 3" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" />
          </svg>
        </span>
      ) : <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>)}
    </h2>
  );
}

export const IntegrationShowcase = React.forwardRef<HTMLElement, IntegrationShowcaseProps>(
  ({ title, subtitle, illustrationSrc, illustrationAlt, integrations, className }, ref) => (
    <section ref={ref} className={cn("w-full bg-white px-[var(--mec-page-gutter)] py-24 font-sans", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">Industry ecosystem</p>
            <HighlightedTitle text={title} />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">{subtitle}</p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="grid size-52 place-items-center rounded-full bg-neutral-950 p-10 md:size-64">
              <img src={illustrationSrc} alt={illustrationAlt} className="max-h-full max-w-full object-contain" />
            </div>
          </div>
        </div>

        <motion.div
          className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {integrations.map((item) => (
            <motion.article key={item.name} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }} className="flex items-start gap-4 border-t border-neutral-200 pt-5">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-neutral-50 p-2">
                <img src={item.iconSrc} alt={`${item.name} logo`} className="max-h-full max-w-full object-contain" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-neutral-950">{item.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-500">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  ),
);

IntegrationShowcase.displayName = "IntegrationShowcase";

const mecIntegrations: Integration[] = [
  { name: "HPE", description: "Enterprise systems and infrastructure perspectives.", iconSrc: "/company-logos/hpe.webp" },
  { name: "Mercedes-Benz", description: "Software-led mobility and complex product systems.", iconSrc: "/company-logos/mercedes-benz.webp" },
  { name: "Oracle", description: "Data platforms and enterprise application thinking.", iconSrc: "/company-logos/oracle.webp" },
  { name: "Adobe", description: "Digital products, design systems and creative technology.", iconSrc: "/company-logos/adobe.webp" },
  { name: "Cisco", description: "Networking, security and connected infrastructure.", iconSrc: "/company-logos/cisco.webp" },
  { name: "Dell", description: "Modern computing and technology operations.", iconSrc: "/company-logos/dell.png" },
  { name: "Palo Alto Networks", description: "Cybersecurity principles and resilient systems.", iconSrc: "/company-logos/palo-alto.webp" },
  { name: "PayPal", description: "Scalable fintech products and payment experiences.", iconSrc: "/company-logos/paypal.webp" },
  { name: "Red Hat", description: "Open-source engineering and cloud-native systems.", iconSrc: "/company-logos/redhat.webp" },
  { name: "Salesforce", description: "Enterprise platforms and customer technology.", iconSrc: "/company-logos/salesforce.webp" },
  { name: "Intel", description: "Compute architecture and performance-led engineering.", iconSrc: "/company-logos/intel.webp" },
  { name: "Siemens", description: "Industrial software and intelligent automation.", iconSrc: "/company-logos/siemens.webp" },
];

export default function MecIntegrationShowcase() {
  return (
    <IntegrationShowcase
      title="Learn from the ~systems~ shaping industry."
      subtitle="MEC connects classroom foundations with the tools, engineering practices and technology contexts used across modern product companies."
      illustrationSrc="/mec-shield.png"
      illustrationAlt="Madras Engineering College crest"
      integrations={mecIntegrations}
    />
  );
}
