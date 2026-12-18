'use client';
import { sitePath } from '@/lib/site-path';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import EducationFunding from '@/components/education-funding';
import { LogoCloud } from '@/components/ui/logo-cloud-2';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, BriefcaseBusiness, GitBranch, Rocket, Zap, Code2, Trophy, HeartHandshake, Flag, ArrowUpRight, ArrowLeft, ArrowRight, Globe2, FileText, Wallet, Plane, UserRound, GraduationCap, Landmark, ClipboardPen, MessagesSquare, MessageCircle, BadgeCheck, BookOpenCheck, Luggage } from 'lucide-react';
import './study-abroad.css';

const destinations = [
 { name: 'United Kingdom', code: 'UK', region: 'Europe', image: 'photo-1513635269975-59663e0ac1ad', city: 'London, United Kingdom', note: 'Explore your next chapter in the UK.', focus: 'Compare taught and research degrees, course modules and university locations.' },
 { name: 'United States', code: 'US', region: 'North America', image: 'photo-1485871981521-5b1fd3805eee', city: 'New York, United States', note: 'Make room for a bigger ambition.', focus: 'Explore programmes by specialisation, research interests and the experience you want to build.' },
 { name: 'Canada', code: 'CA', region: 'North America', image: 'photo-1517935706615-2717063c2225', city: 'Toronto, Canada', note: 'New perspectives. New possibilities.', focus: 'Look at course-based and research pathways, campus life and the total cost of studying.' },
 { name: 'Australia', code: 'AU', region: 'Asia Pacific', image: 'photo-1506973035872-a4ec16b8e8d9', city: 'Sydney, Australia', note: 'Take your learning further.', focus: 'Compare course structures, entry requirements and intakes to find a programme that fits.' },
 { name: 'Ireland', code: 'IE', region: 'Europe', image: 'photo-1549918864-48ac978761a4', city: 'Dublin, Ireland', note: 'A fresh setting for your next step.', focus: 'Explore higher-study options and look closely at modules, projects and application requirements.' },
 { name: 'France', code: 'FR', region: 'Europe', image: 'photo-1502602898657-3e91760cbb34', city: 'Paris, France', note: 'Find inspiration beyond borders.', focus: 'Research programmes, teaching languages and academic requirements alongside your personal goals.' },
 { name: 'New Zealand', code: 'NZ', region: 'Asia Pacific', image: 'photo-1469521669194-babb45599def', city: 'New Zealand', note: 'Explore your next chapter in New Zealand.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Germany', code: 'DE', region: 'Europe', image: 'photo-1560969184-10fe8719e047', city: 'Germany', note: 'Explore your next chapter in Germany.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Sweden', code: 'SE', region: 'Europe', image: 'photo-1509356843151-3e7d96241e11', city: 'Sweden', note: 'Explore your next chapter in Sweden.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Finland', code: 'FI', region: 'Europe', image: 'photo-1538332576228-eb5b4c4de6f5', city: 'Finland', note: 'Explore your next chapter in Finland.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Netherlands', code: 'NL', region: 'Europe', image: 'photo-1534351590666-13e3e96b5017', city: 'Netherlands', note: 'Explore your next chapter in Netherlands.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Singapore', code: 'SG', region: 'Asia Pacific', image: 'photo-1525625293386-3f8f99389edd', city: 'Singapore', note: 'Explore your next chapter in Singapore.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
 { name: 'Dubai', code: 'AE', region: 'Middle East', image: 'photo-1512453979798-5ea266f8880c', city: 'Dubai', note: 'Explore your next chapter in Dubai.', focus: 'Find programmes that fit your interests. Compare course content, entry requirements and university locations.' },
];
const regions = ['All', 'Europe', 'North America', 'Asia Pacific', 'Middle East'];
const faqs = [
 ['When should I start planning?', 'Start while you have time to explore courses and strengthen your profile. Work backwards from each university’s application deadline, allowing time for documents, any required tests and funding research.'],
 ['How do I choose a destination?', 'Begin with your subject interests, preferred learning environment and budget. Compare actual programmes rather than choosing a country alone. The destination explorer above is a starting point for that conversation.'],
 ['Do I need IELTS, TOEFL, GRE or GMAT?', 'Test requirements depend on the university and programme. Check the official admissions page for your shortlist before booking a test; exemptions and accepted tests can differ.'],
 ['Can I explore scholarships?', 'Yes. Research university scholarships and other funding opportunities alongside your applications. Check eligibility, deadlines and what each award covers directly with the provider.'],
 ['Who can I speak to at MEC?', 'Use “Plan my next step” to contact the MEC team about Study Abroad. Share your current course, areas of interest and any destinations you are considering.'],
];
const enquiry = '/contact-us?interest=Study%20Abroad';
const photo = (id: string, width=1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function StudyAbroad() {
 const [region, setRegion] = useState('All');
 const filteredDestinations = destinations.filter(item => region === 'All' || item.region === region);
 const [carouselRef, carouselApi] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1 });
 const [activeSlide, setActiveSlide] = useState(0);
 useEffect(() => {
  if (!carouselApi) return;
  const update = () => setActiveSlide(carouselApi.selectedScrollSnap());
  carouselApi.on('select', update).on('reInit', update);
  update();
  return () => { carouselApi.off('select', update).off('reInit', update); };
 }, [carouselApi]);
 useEffect(() => { carouselApi?.reInit(); carouselApi?.scrollTo(0, true); }, [carouselApi, region]);
 useEffect(() => {
  if (!carouselApi) return;
  const viewport = carouselApi.rootNode();
  let accumulated = 0;
  let lastMove = 0;
  let lastEvent = 0;
  const onWheel = (event: WheelEvent) => {
   if (event.ctrlKey || carouselApi.scrollSnapList().length < 2) return;
   const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
   if (!delta) return;
   event.preventDefault();
   const now = performance.now();
   if (now - lastEvent > 180 || Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
   lastEvent = now;
   if (now - lastMove < 350) return;
   accumulated += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1);
   if (Math.abs(accumulated) < 35) return;
   if (accumulated > 0) carouselApi.scrollNext();
   else carouselApi.scrollPrev();
   accumulated = 0;
   lastMove = now;
  };
  viewport.addEventListener('wheel', onWheel, { passive: false });
  return () => viewport.removeEventListener('wheel', onWheel);
 }, [carouselApi]);
 const selectRegion = (next: string) => setRegion(next);
 return <main className="study-page">
  <section className="study-hero study-wrap mec-wide-layout">
   <div className="study-hero-copy"><span className="study-eyebrow"><Globe2 data-icon-size="small" /> MEC / STUDY ABROAD</span>
    <h1>Your ambition.<br />A world of<br /><em>possibilities.</em></h1>
    <p>Start at MEC. See where you could go next. Explore international higher studies and make a plan that feels right for you.</p>
    <div className="study-hero-foot"><span>MS / MSc</span><span>MBA</span><span>Research</span></div>
    <div className="study-actions"><Link className="study-button" href={enquiry}>Plan my next step <ArrowUpRight data-icon-size="default" /></Link><a className="study-text-link" href="#destinations">Explore destinations <ArrowRight data-icon-size="default"/></a></div>
   </div>
   <div className="study-hero-visual"><Image src={sitePath("/images/study-abroad/london-hero.webp")} alt="London skyline beside the River Thames" fill preload fetchPriority="high" sizes="(max-width: 800px) 100vw, 50vw" /><span className="study-photo-tag"><Globe2 data-icon-size="small"/> THINK BEYOND BORDERS</span><div className="study-boarding"><div><span>YOUR NEXT CHAPTER</span><Plane data-icon-size="feature"/></div><strong>MAA <span>············→</span> WORLD</strong><div className="study-boarding-bottom"><span>From curiosity to possibility</span><ArrowUpRight data-icon-size="default"/></div></div><span className="study-visual-caption">A new place. A wider perspective.</span></div>
  </section>
  <section className="study-universities study-wrap" aria-labelledby="study-universities-heading">
   <header><p className="study-universities-label">Study Abroad</p><h2 id="study-universities-heading">We don&apos;t just talk.</h2><p>MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p></header>
   <LogoCloud />
  </section>

  <section className="study-wrap study-section mec-light-section" id="destinations"><div className="study-section-heading"><div><span className="study-eyebrow">A WORLD TO EXPLORE</span><h2>Where will<br /><em>you go next?</em></h2></div><p>Different places. Different perspectives.<br />Start exploring a destination, then find the academic fit that matters to you.</p></div>
   <div className="study-gallery-toolbar">
    <fieldset className="study-gallery-filters" aria-label="Filter destinations by region">{regions.map(item => <button type="button" key={item} aria-pressed={region === item} onClick={() => selectRegion(item)}>{item === 'All' ? 'All destinations' : item}</button>)}</fieldset>
    <span className="study-gallery-count">{filteredDestinations.length} {filteredDestinations.length === 1 ? 'destination' : 'destinations'}</span>
   </div>
   <div className="study-destination-viewport" ref={carouselRef} id="destination-gallery"><div className="study-destination-gallery">
    {filteredDestinations.map(item => <Link className="study-destination-card" key={item.code} href={`/contact-us?interest=${encodeURIComponent('Study Abroad — '+item.name)}`} aria-label={`Discuss studying in ${item.name}`}>
     <div className="study-destination-card-photo"><Image src={photo(item.image,700)} alt={item.city} fill unoptimized sizes="(max-width: 600px) 50vw, (max-width: 1000px) 50vw, 25vw"/><span className="study-destination-card-code">{item.code}</span><span className="study-destination-card-arrow"><ArrowUpRight data-icon-size="default"/></span></div>
     <div className="study-destination-card-caption"><span>{item.name === 'Dubai' ? 'United Arab Emirates' : item.region}</span><h3>{item.name}</h3></div>
    </Link>)}
   </div>
   </div>
   <div className="study-gallery-footer"><span aria-live="polite">{String(activeSlide + 1).padStart(2, '0')} / {String(filteredDestinations.length).padStart(2, '0')} destinations</span><div className="study-gallery-controls"><button type="button" aria-label="Previous destination" aria-controls="destination-gallery" disabled={filteredDestinations.length < 2} onClick={() => carouselApi?.scrollPrev()}><ArrowLeft data-icon-size="default"/></button><button type="button" aria-label="Next destination" aria-controls="destination-gallery" disabled={filteredDestinations.length < 2} onClick={() => carouselApi?.scrollNext()}><ArrowRight data-icon-size="default"/></button></div></div>
  </section>

  <section className="study-wrap study-section" id="planning"><div className="study-section-heading"><div><span className="study-eyebrow">SMALL STEPS. A BIGGER PICTURE.</span><h2>A big move.<br /><em>A thoughtful plan.</em></h2></div><p>Bring your questions. Build your shortlist.<br />Take the journey one decision at a time.</p></div>
   <ol className="study-steps-compact">{[
    { icon: UserRound, title: 'Profile Evaluation' },
    { icon: GraduationCap, title: 'Course Selection' },
    { icon: Landmark, title: 'University Shortlisting' },
    { icon: FileText, title: 'SOP, LOR Crafting' },
    { icon: ClipboardPen, title: 'Application Filling' },
    { icon: MessagesSquare, title: 'Admission Interview' },
    { icon: MessageCircle, title: 'University Follow up' },
    { icon: BadgeCheck, title: 'Scholarship Guidance' },
    { icon: Wallet, title: 'Education Loan' },
    { icon: BookOpenCheck, title: 'Visa Guidance' },
    { icon: MessagesSquare, title: 'Visa Interview' },
    { icon: Luggage, title: 'Travel & Accommodation' },
   ].map((step,index)=><li key={step.title}><span className="study-step-icon"><step.icon size={21} strokeWidth={1.5} aria-hidden="true"/></span><span className="study-step-title">{step.title}</span><span className="study-step-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span></li>)}</ol>
  </section>
  <section className="study-wrap study-section" id="build-your-profile">
   <div className="study-profile">
    <header className="study-profile-heading"><div><span className="study-eyebrow">MORE THAN YOUR GRADES</span><h2>Build a profile<br /><em>that’s yours.</em></h2></div><div><p>Real experience. Things you’ve built. People you’ve helped. Make your time at MEC a story worth sharing.</p><Link className="study-text-link" href="/home">Explore learning at MEC <ArrowUpRight data-icon-size="default"/></Link></div></header>
    <div className="study-profile-grid">{[
     { icon: BriefcaseBusiness, title: 'Internships', tag: 'EXPERIENCE', text: 'Work with real teams. Turn industry experience into lessons you can share.' },
     { icon: GitBranch, title: 'Git & open source', tag: 'CONTRIBUTE', text: 'Make meaningful commits. Document your progress and contribute to shared code.' },
     { icon: Rocket, title: 'Product building', tag: 'CREATE', text: 'Go from an idea to a working product. Test with users and keep improving.' },
     { icon: Zap, title: 'Hackathons', tag: 'EXPERIMENT', text: 'Team up, think fast and turn a challenge into a working solution.' },
     { icon: Code2, title: 'Coding challenges', tag: 'SOLVE', text: 'Sharpen your algorithms and problem-solving through practice and competitions.' },
     { icon: Trophy, title: 'Sports & teamwork', tag: 'PUSH YOURSELF', text: 'Build discipline, resilience and team spirit—on and off the field.' },
     { icon: HeartHandshake, title: 'Volunteering', tag: 'GIVE BACK', text: 'Use your time and skills to support causes and communities you care about.' },
     { icon: Flag, title: 'Leadership', tag: 'TAKE INITIATIVE', text: 'Lead a club, organise an event or start something that brings people together.' },
    ].map((item,index)=><article className="study-profile-card" key={item.title}><div className="study-profile-card-top"><span className="study-profile-icon"><item.icon size={25} strokeWidth={1.6} aria-hidden="true"/></span><span>{String(index+1).padStart(2,'0')}</span></div><span className="study-profile-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    <p className="study-profile-note"><span aria-hidden="true">✳</span> Follow your interests. Build with purpose. Show your progress.</p>
   </div>
  </section>
  <EducationFunding />
  <section className="study-wrap study-section study-faq" id="study-faq"><div><span className="study-eyebrow">LET’S CLEAR A FEW THINGS UP</span><h2>Big questions.<br /><em>Start here.</em></h2><p>Still figuring it out? That’s a good place to begin.</p><Link className="study-text-link" href={enquiry}>Ask the MEC team <ArrowUpRight data-icon-size="default"/></Link></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus aria-hidden="true" /></summary><p>{a}</p></details>)}</div></section>
  <section className="study-wrap study-closing"><div><span className="study-eyebrow">FROM MEC TO WHAT’S NEXT</span><h2>The world is open.<br /><em>Where do you want to go?</em></h2><div><p>You bring the ambition.<br />Let’s talk about your next step.</p><Link className="study-button" href={enquiry}>Let’s start a conversation <ArrowUpRight data-icon-size="default"/></Link></div></div></section>
 </main>;
}

