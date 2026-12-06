import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { startupToolLogos } from '@/lib/startup-tool-logos';
import './startup-tools.css';

export default function StartupTools({ applyHref = '/contact-us?interest=Admissions' }: {
 applyHref?: string;
} = {}) {
 return <section className="startup-tools" aria-labelledby="startup-tools-heading">
  <div className="startup-tools-copy">
   <p className="startup-tools-label">No cost. Just build.</p>
   <h2 id="startup-tools-heading">Supercharge<br /><span>your learning</span></h2>
   <p>Get access to 20+ developer tools with free student credits to build, test, and deploy real-world projects while gaining hands-on experience from day one.</p>
   <div className="startup-tools-actions">
    <Link href="/contact-us?interest=Startup%20and%20entrepreneurship">Talk to our expert</Link>
    <Link href={applyHref}>Apply Now <ArrowRight aria-hidden="true" /></Link>
   </div>
  </div>
  <ul className="startup-tools-grid" aria-label="Developer tools">
   {startupToolLogos.map(tool => <li key={tool.name} title={tool.name}><Image src={tool.src} alt={tool.name} width={48} height={48} unoptimized /></li>)}
  </ul>
 </section>;
}
