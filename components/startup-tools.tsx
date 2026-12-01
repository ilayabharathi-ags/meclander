import Image from 'next/image';
import Link from 'next/link';
import './startup-tools.css';

const tools = [
  {
    "src": "https://www.madrascollege.ac.in/bucket/Anthropic-2.png",
    "name": "Anthropic"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/antigravity-2.png",
    "name": "Antigravity"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/aws-2.png",
    "name": "Amazon Web Services"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/claudea-i.png",
    "name": "Claude AI"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/Coinbase.png",
    "name": "Coinbase"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/copilot.png",
    "name": "GitHub Copilot"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/crusor-2.png",
    "name": "Cursor AI"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/Firebase-2.png",
    "name": "Firebase"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/Firecrawl.png",
    "name": "Firecrawl"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/gemini-cli.png",
    "name": "Gemini CLI"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/Google-Computing-.png",
    "name": "Google Cloud Computing"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/grok.png",
    "name": "Grok"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/lovable.png",
    "name": "Lovable"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/Microsoft-Azure.png",
    "name": "Microsoft Azure"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/openai.png",
    "name": "OpenAI"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/phonepay.png",
    "name": "PhonePe"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/supabase.png",
    "name": "Supabase"
  },
  {
    "src": "https://www.madrascollege.ac.in/bucket/zoho.png",
    "name": "Zoho"
  }
];

export default function StartupTools() {
 return <section className="startup-tools" aria-labelledby="startup-tools-heading">
  <div className="startup-tools-copy">
   <p className="startup-tools-label">No cost. Just build.</p>
   <h2 id="startup-tools-heading">Supercharge<br />your learning</h2>
   <p>Get access to 20+ developer tools with free student credits to build, test, and deploy real-world projects while gaining hands-on experience from day one.</p>
   <div className="startup-tools-actions">
    <Link href="/contact-us?interest=Startup%20and%20entrepreneurship">Talk to our expert</Link>
    <Link href="/contact-us?interest=Admissions">Apply Now <span aria-hidden="true">→</span></Link>
   </div>
  </div>
  <ul className="startup-tools-grid" aria-label="Developer tools">
   {tools.map(tool => <li key={tool.name} title={tool.name}><Image src={tool.src} alt={tool.name} width={48} height={48} unoptimized /></li>)}
  </ul>
 </section>;
}
