import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { startupToolLogos } from '@/lib/startup-tool-logos';
import './startup-tools.css';

export default function StartupTools({ iconsOnly = false }: {
 iconsOnly?: boolean;
} = {}) {
 return <section
  className={iconsOnly ? 'startup-tools startup-tools--icons-only' : 'startup-tools'}
  id={iconsOnly ? 'startup-tools-heading' : undefined}
  aria-label={iconsOnly ? 'Developer tools' : undefined}
  aria-labelledby={iconsOnly ? undefined : 'startup-tools-heading'}
 >
  {!iconsOnly && <div className="startup-tools-copy">
   <p className="startup-tools-label">No cost. Just build.</p>
   <h2 id="startup-tools-heading">Supercharge<br /><span>your learning</span></h2>
   <p>Explore 20+ developer tools with free student credits. Use AI to prototype, connect your app to a database, and deploy it to the cloud.</p>
   <div className="startup-tools-actions">
    <Link href="/contact-us?interest=Startup%20and%20entrepreneurship">Talk to our expert</Link>
    <Link href="/contact-us?interest=Admissions">Apply Now <ArrowRight aria-hidden="true" /></Link>
   </div>
  </div>}
  <ul className="startup-tools-grid" aria-label="Developer tools">
   {startupToolLogos.map(tool => <li key={tool.name} title={tool.name}><Image src={tool.src} alt={tool.name} width={48} height={48} unoptimized /></li>)}
  </ul>
 </section>;
}
