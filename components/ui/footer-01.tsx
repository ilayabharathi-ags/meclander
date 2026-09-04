const columns = [
  { title: 'About us', links: ['Our Story', 'Life @ MEC', 'Careers'] },
  { title: 'Academics', links: ['B.Tech CSE', 'AI + Data Science', 'AI + Machine Learning', 'Cyber Security'] },
  { title: 'Innovation', links: ['Student Entrepreneurship', 'Startup++', 'Industry Projects'] },
  { title: 'Other links', links: ['Placements', 'Admissions', 'Events', 'Blog', 'Policies and Resources', 'Alumni'] },
];

const socials = [
  { label: 'Instagram', mark: 'IG', href: 'https://www.instagram.com/madras.engineering.college' },
  { label: 'Facebook', mark: 'FB', href: 'https://www.facebook.com/people/Madras-Engineering-College/61582431942242/' },
  { label: 'LinkedIn', mark: 'IN', href: 'https://www.linkedin.com/school/madras-engineering-college' },
  { label: 'YouTube', mark: 'YT', href: 'https://www.youtube.com/@MadrasEngineeringCollege' },
];

export default function Footer() {
  return (
    <footer className="mec-reference-footer relative flex w-full flex-col overflow-hidden bg-black font-[Arial,Helvetica,sans-serif] text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <img src="/hero-poster.webp" alt="" className="h-full w-full scale-110 object-cover opacity-30 blur-[12px]" />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black/85" />
      </div>

      <div className="mec-footer-inner relative z-10">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div>
            <a href="#top" className="mec-footer-brand" aria-label="Madras Engineering College home">
              <img className="mec-logo-mark" src="/mec-shield.png" alt="" aria-hidden="true" />
              <span className="mec-wordmark"><strong>Madras</strong><span>Engineering College</span></span>
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-5 text-base font-black tracking-[-.025em]">{column.title}</h2>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href={link === 'Admissions' ? 'https://admissions.madrascollege.ac.in/' : '#'} className="text-sm font-medium text-white/50 transition-colors hover:text-white">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mb-5 text-base font-black tracking-[-.025em]">Contact</h2>
            <div className="space-y-3 text-sm font-medium leading-6 text-white/50">
              <a href="tel:+917002080020" className="block transition-colors hover:text-white">+91 70020 80020</a>
              <a href="mailto:info@madrascollege.ac.in" className="block break-all transition-colors hover:text-white">info@madrascollege.ac.in</a>
              <p>Tambaram Road,<br />Vellarai, Tamil Nadu<br />602105</p>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-14">
          <div>
            <h2 className="mb-4 text-base font-black tracking-[-.025em]">Accreditations / Affiliations</h2>
            <div className="flex items-center gap-5">
              <div className="grid h-16 w-16 place-items-center rounded-sm bg-white p-2"><img src="/anna-university.png" alt="Anna University" className="h-full w-full object-contain" /></div>
              <div className="grid h-16 w-16 place-items-center rounded-sm bg-white p-2"><img src="/aicte.png" alt="AICTE" className="h-full w-full object-contain" /></div>
            </div>
            <div className="mt-4 flex gap-2">
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={`MEC on ${social.label}`} className="grid h-10 w-10 place-items-center text-xs font-black text-white/75 transition-colors hover:text-white">{social.mark}</a>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/40">Affiliated to Anna University and approved by AICTE.</p>
          </div>

        </div>
      </div>

      <div className="mec-footer-inner relative z-10 mt-9 flex flex-col gap-4 border-t border-white/20 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright © 2026 Madras Engineering College</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          <a href="https://www.madrascollege.ac.in/MandatoryDisclosure.pdf" target="_blank" rel="noreferrer" className="hover:text-white">Mandatory Disclosure</a>
          <a href="https://www.madrascollege.ac.in/campus-security-audit.pdf" target="_blank" rel="noreferrer" className="hover:text-white">Campus Security Audit</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
