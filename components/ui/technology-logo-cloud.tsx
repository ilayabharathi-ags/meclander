import type React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { sitePath } from "@/lib/site-path";

const partnerLogos = [
  { name: "Google", src: "/company-logos/google.svg" },
  { name: "Microsoft", src: "/company-logos/microsoft-on-white.svg" },
  { name: "Amazon", src: "/company-logos/amazon-on-white.svg" },
  { name: "Oracle", src: "/company-logos/oracle.webp" },
  { name: "Adobe", src: "/company-logos/adobe.webp" },
  { name: "Cisco", src: "/company-logos/cisco.webp" },
  { name: "Intel", src: "/company-logos/intel.webp" },
  { name: "Salesforce", src: "/company-logos/salesforce.webp" },
  { name: "Atlassian", src: "/company-logos/atlassian.webp" },
  { name: "PayPal", src: "/company-logos/paypal.webp" },
  { name: "Red Hat", src: "/company-logos/redhat.webp" },
  { name: "LinkedIn", src: "/company-logos/linkedin.webp" },
  { name: "Qualcomm", src: "/company-logos/qualcomm.webp" },
  { name: "Mercedes-Benz", src: "/company-logos/mercedes-benz.webp" },
  { name: "Dell Technologies", src: "/company-logos/dell.png" },
  { name: "SAP", src: "/company-logos/sap.webp" },
  { name: "IBM", src: "/company-logos/ibm.svg" },
  { name: "Figma", src: "/company-logos/figma.svg" },
];

export function TechnologyLogoCloud({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      aria-label="MEC hiring and technology partner companies"
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
        className,
      )}
      {...props}
    >
      {partnerLogos.map((logo) => (
        <li
          key={logo.name}
          className="flex min-h-24 items-center justify-center rounded-xl border border-[#2a3026] bg-[#f4f6ef] px-4 py-4"
        >
          <Image
            unoptimized
            src={sitePath(logo.src)}
            alt={logo.name}
            width={124}
            height={36}
            className="max-h-9 w-auto max-w-[116px] object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
