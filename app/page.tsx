'use client';

import { ArrowRight, Bot, BriefcaseBusiness, ChevronDown, Code2, Menu, Rocket, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

const programs = [
  ['01','CSE','Computer Science & Engineering','Build sleek, scalable, future-ready technology.','lime'],
  ['02','AI + DS','Artificial Intelligence & Data Science','Data instincts plus AI execution for what comes next.','violet'],
  ['03','AI + ML','CSE — AI & Machine Learning','Design intelligent systems that learn and scale.','orange'],
  ['04','CS + BS','Computer Science & Business Systems','Technology and business, built for the real world.','blue'],
  ['05','IT','Information Technology','Build dependable enterprise systems at scale.','pink'],
  ['06','CYBER','CSE — Cyber Security','Secure systems and protect the digital future.','yellow'],
];
const faqs = [
  ['What programs does MEC offer?','Six future-focused B.E. and B.Tech programs spanning Computer Science, IT, AI & Data Science, AI & Machine Learning, Cyber Security, and Computer Science & Business Systems.'],
  ['Is Madras Engineering College affiliated?','Yes. Madras Engineering College is affiliated to Anna University and approved by AICTE. The TNEA counselling code is 1203.'],
  ['Are scholarships available?','Merit-based academic and sports scholarships are available, alongside eligible government scholarship pathways. Our admissions team can explain the options for your profile.'],
  ['What makes learning at MEC different?','Students learn by building: practical labs, AI tools, live projects, startup exposure, internships, career preparation and mentorship sit alongside the Anna University curriculum.'],
];

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [openFaq,setOpenFaq]=useState(0);
  return <main>
    <div className="announcement">Admissions open for the 2026 cohort <span>•</span> TNEA Code 1203</div>
    <nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="#top"><span className="brand-mark">M</span><span>Madras<br/>Engineering College</span></a>
      <div className="nav-links"><a href="#programs">Programs</a><a href="#learning">Why MEC</a><a href="#campus">Campus</a><a href="#faq">FAQ</a></div>
      <a className="button button-dark nav-cta" href="#apply">Apply now <ArrowRight size={16}/></a>
      <button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      {menuOpen&&<div className="mobile-menu"><a href="#programs">Programs</a><a href="#learning">Why MEC</a><a href="#campus">Campus life</a><a href="#faq">FAQ</a><a className="button button-lime" href="#apply">Apply now</a></div>}
    </nav>

    <section className="hero shell" id="top">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> Not your typical engineering college</div><h1>Engineering a<br/><span>10x mindset.</span></h1><p>India&apos;s startup, AI and product-focused engineering college—where ambitious students learn deeply, build quickly and turn ideas into real-world products.</p><div className="hero-actions"><a className="button button-lime" href="#apply">Start your application <ArrowRight size={17}/></a><a className="text-link" href="tel:+917002080020">Talk to an expert ↗</a></div><div className="hero-proof"><div><strong>250+</strong><span>Startup tie-ups</span></div><div><strong>50+</strong><span>AI tools</span></div><div><strong>100%</strong><span>Internship opportunities</span></div></div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=85&w=1400" alt="Engineering students collaborating on campus"/><div className="floating-card card-top"><Bot/><span><b>AI-native</b><br/>from day one</span></div><div className="floating-card card-bottom"><Rocket/><span><b>Build. Launch.</b><br/>Learn for real.</span></div><div className="scribble">IDEAS → IMPACT</div></div>
    </section>

    <section className="logo-strip"><span>HIRING ECOSYSTEM</span><b>HPE</b><b>Mercedes-Benz</b><b>ORACLE</b><b>Adobe</b><b>Salesforce</b><b>PayPal</b></section>
    <section className="programs section shell" id="programs"><div className="section-head"><div><div className="eyebrow dark-dot">Our program stack</div><h2>Find your vibe.<br/>Build your path.</h2></div><p>Choose a future-ready domain, master the fundamentals and graduate with proof of what you can build—not just a marksheet.</p></div><div className="program-grid">{programs.map(([num,code,title,line,tone])=><a className={`program-card ${tone}`} href="#apply" key={code}><div className="program-top"><span>{num}</span><ArrowRight/></div><div><div className="program-code">B.E. / B.TECH · {code}</div><h3>{title}</h3><p>{line}</p></div><span className="program-cta">Explore program →</span></a>)}</div></section>
    <section className="learning" id="learning"><div className="shell"><div className="learning-title"><div><div className="eyebrow lime-dot">The MEC advantage</div><h2>Anna University roots.<br/><em>AI-native thinking.</em></h2></div></div><div className="pillar-grid"><article><Code2/><span>01</span><h3>200+ hours of AI learning</h3><p>Code with clarity, build elegantly and use modern AI tools without losing engineering depth.</p></article><article><BriefcaseBusiness/><span>02</span><h3>Career-ready by design</h3><p>Live projects, internships, portfolio building and interview preparation shaped by industry.</p></article><article><Rocket/><span>03</span><h3>Product from day one</h3><p>Move from idea to prototype to launch with labs, mentors and a campus startup ecosystem.</p></article><article><ShieldCheck/><span>04</span><h3>Personal learning</h3><p>Small classrooms, focused faculty attention and pathways tailored to each student&apos;s ambition.</p></article></div></div></section>
    <section className="campus section shell" id="campus"><div className="campus-copy"><div className="eyebrow dark-dot">Life at MEC</div><h2>A campus that<br/>keeps up with you.</h2><p>Smart labs for the grind. Open spaces for big ideas. Sports, culturals, founder sessions and friendships that make four years feel like the start of something much bigger.</p><a className="button button-dark" href="#apply">Discover student life <ArrowRight size={17}/></a></div><div className="campus-photo"><img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=85&w=1400" alt="College campus life"/><div className="campus-tag">LEARN · BUILD · BELONG</div></div></section>
    <section className="outcomes"><div className="shell outcomes-inner"><div><b>₹8 LPA*</b><span>Average placement offer</span></div><div><b>14</b><span>Smart technology labs</span></div><div><b>10:1</b><span>Student–faculty ratio</span></div><div><b>₹1 Cr</b><span>Startup fund access</span></div></div></section>
    <section className="faq section shell" id="faq"><div className="faq-title"><div className="eyebrow dark-dot">Good questions</div><h2>Everything you<br/>need to know.</h2><p>Still curious? Our admissions team is happy to help.</p><a className="text-link" href="tel:+917002080020">+91 70020 80020 ↗</a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?'open':''}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{q}</span><ChevronDown/></button><div className="faq-answer"><p>{a}</p></div></div>)}</div></section>
    <section className="apply" id="apply"><div className="shell apply-inner"><div><div className="eyebrow lime-dot">Applications now open</div><h2>Join the<br/><span>2026 cohort.</span></h2><p>Find your people. Build real skills. Chase what excites you. Your next chapter starts here.</p></div><div className="apply-card"><div className="tnea"><span>TNEA counselling code</span><strong>1203</strong></div><a className="button button-lime" href="https://www.madrascollege.ac.in/" target="_blank" rel="noreferrer">Apply for admission <ArrowRight size={17}/></a><a className="button button-outline" href="tel:+917002080020">Request a callback</a></div></div></section>
    <footer><div className="shell footer-grid"><div className="footer-brand"><div className="brand"><span className="brand-mark">M</span><span>Madras<br/>Engineering College</span></div><p>Tambaram Road, Vellarai (Chennai Metropolitan Area), Tamil Nadu – 602105, India</p></div><div><h4>Explore</h4><a href="#programs">Programs</a><a href="#learning">Why MEC</a><a href="#campus">Campus life</a></div><div><h4>Admissions</h4><a href="#apply">Apply now</a><a href="tel:+917002080020">Talk to us</a><a href="https://www.madrascollege.ac.in/MandatoryDisclosure.pdf">Mandatory disclosure</a></div><div><h4>Recognition</h4><p>Affiliated to<br/><b>Anna University</b></p><p>Approved by<br/><b>AICTE</b></p></div></div><div className="shell footer-bottom"><span>© 2026 Madras Engineering College</span><span>Learn. Lead. Level up.</span></div></footer>
  </main>;
}
