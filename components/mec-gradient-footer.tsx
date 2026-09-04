const navLinks = ["Home", "CSE", "IT", "AI+DS", "AI+ML", "CyberSec", "CS+BS", "Apply Now"];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/madras.engineering.college", mark: "IG" },
  { label: "Facebook", href: "https://www.facebook.com/people/Madras-Engineering-College/61582431942242/", mark: "FB" },
  { label: "YouTube", href: "https://www.youtube.com/@MadrasEngineeringCollege", mark: "YT" },
  { label: "LinkedIn", href: "https://www.linkedin.com/school/madras-engineering-college", mark: "IN" },
];

export function MecGradientFooter() {
  return (
    <footer className="w-full overflow-hidden bg-white px-[var(--mec-page-gutter)] pb-0 pt-14 font-[Arial,Helvetica,sans-serif] text-[#111] sm:pt-16 lg:pt-20">
      <div className="mx-auto flex max-w-[1500px] flex-col items-center text-center">
        <div className="flex flex-col items-center justify-center gap-9 sm:flex-row sm:gap-14">
          <img src="/footer-logo.png" alt="Madras Engineering College" className="h-auto w-[260px] object-contain sm:w-[300px]" />

          <div className="flex items-end gap-8 sm:gap-12">
            <div>
              <p className="mb-3 text-sm">Affiliated to</p>
              <img src="/anna-university.png" alt="Anna University" className="h-28 w-28 object-contain sm:h-32 sm:w-32" />
            </div>
            <div>
              <p className="mb-3 text-sm">Accredited by</p>
              <img src="/aicte.png" alt="AICTE" className="h-28 w-28 object-contain sm:h-32 sm:w-32" />
            </div>
          </div>
        </div>

        <nav className="mt-12 flex flex-wrap items-center justify-center gap-y-3 text-base sm:text-lg" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a
              key={link}
              href={link === "Home" ? "#top" : link === "Apply Now" ? "https://admissions.madrascollege.ac.in/" : "#programs"}
              className="border-r border-black/35 px-4 leading-none transition-opacity last:border-0 hover:opacity-55"
            >
              {link}
            </a>
          ))}
          <a href="tel:+917002080020" className="px-4 text-xl font-black leading-none sm:text-2xl">+91 70020 80020</a>
        </nav>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-5 text-lg">
          <span>Connect with us</span>
          <span className="h-6 w-px bg-black/50" aria-hidden="true" />
          <div className="flex items-center gap-5 text-black/20">
            {socialLinks.map(({ label, href, mark }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-xs font-black transition-colors hover:text-black">
                {mark}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-base sm:text-lg">
          <span>© Madras Engineering College. All Rights Reserved</span>
          <span className="hidden text-black/50 sm:inline">|</span>
          <a href="https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" target="_blank" rel="noreferrer" className="hover:opacity-55">Mandatory Disclosure</a>
          <span className="hidden text-black/50 sm:inline">|</span>
          <a href="https://www.madrascollege.ac.in/campus-security-audit.pdf" target="_blank" rel="noreferrer" className="hover:opacity-55">Campus Security Audit</a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <div className="flex -space-x-3" aria-label="MEC first-year students">
            {Array.from({ length: 10 }, (_, index) => (
              <img
                key={index}
                src={`/student-${index + 1}.png`}
                alt=""
                aria-hidden="true"
                className="h-11 w-11 rounded-full border-2 border-white object-cover sm:h-12 sm:w-12"
              />
            ))}
          </div>
          <p className="text-base font-semibold sm:text-lg">Built with <span className="text-red-500">♥</span> while learning — by our first-year students</p>
        </div>

        <p className="mt-10 whitespace-nowrap text-[clamp(3rem,9vw,9.5rem)] font-black leading-[.8] tracking-[-.075em] text-black/[.08]">
          Learn. Lead. Level Up.
        </p>
      </div>
    </footer>
  );
}
