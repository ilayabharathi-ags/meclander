'use client';
import { campusStudentQuotes } from './campus-student-quotes';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';

import { sitePath } from '@/lib/site-path';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Play, X, Plus, MapPin, Heart, MoveUpRight } from 'lucide-react';
import { media, support, type CampusMedia } from './content';
import './campus-life-sections.css';

function Photo({ item, className = '', sizes = '(max-width: 750px) 92vw, 45vw' }: { item: CampusMedia; className?: string; sizes?: string }) {
  return <Image src={item.image} alt={item.title} fill unoptimized sizes={sizes} className={className} style={{ objectFit: 'cover' }} />;
}
function MediaModal({ item, close }: { item: CampusMedia | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    if (!item || !element) return;
    setError(false);
    window.dispatchEvent(new Event('mec:media-open'));
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { element.close(); document.body.style.overflow = previous; };
  }, [item]);
  return <dialog ref={dialog} className="cl-media-dialog" onCancel={close} onClose={close} aria-labelledby="cl-media-title">
    {item && <><div className="cl-media-dialog-top"><h2 id="cl-media-title">{item.title}</h2><button type="button" onClick={close} aria-label="Close media"><X aria-hidden="true" /></button></div>
      {item.video ? <video key={item.id} src={item.video} poster={item.image} controls autoPlay muted playsInline onError={() => setError(true)} aria-label={item.title} /> : <div className="cl-modal-image"><Image src={item.image} alt={item.title} fill unoptimized sizes="90vw" style={{ objectFit: 'contain' }} /></div>}
      {error && <p role="alert" className="cl-media-error">This video couldn’t load. Please close it and try again.</p>}
    </>}
  </dialog>;
}

export default function CampusLifeSections() {
  const [selected, setSelected] = useState<CampusMedia | null>(null);
  const testimonialRail = useRef<HTMLDivElement>(null);
  const byId = (id: string) => media.find(item => item.id === id)!;
  const open = (id: string) => setSelected(byId(id));

  return <div className="cl-page">

    <section id="events-celebrations" className="cl-section cl-events" aria-labelledby="cl-events-title">
      <div className="cl-festival-heading"><div><h2 id="cl-events-title">You had to<br /><em>be there.</em></h2></div><p>The music. The people. The moments.<br />Press play on campus life.</p></div>
      <div className="cl-festival-grid">
        {[['pongal', 'Pongal', 'Traditions, made together.', 'CELEBRATE'], ['madrascals', 'Mad Rascals', 'Turn the volume up.', 'LET LOOSE'], ['bootcamp', 'Boot camp', 'Bring your curiosity.', 'MAKE SOMETHING'], ['roadies', 'MEC Roadies', 'Take on the challenge.', 'JOIN THE ACTION'], ['football', 'Match day', 'A little friendly rivalry.', 'GAME ON']].map(([id, title, subtitle, category], index) => <button type="button" className={`cl-festival-card cl-festival-${index}`} key={id} onClick={() => open(id)} aria-label={`Watch ${title}`}>
          <span className="cl-festival-image mec-video-frame"><Photo item={byId(id)} sizes="(max-width: 750px) 85vw, 31vw" /><span className="cl-festival-badge">{category}</span><span className="cl-round-play"><VideoPlayGlyph /></span></span>
          <span className="cl-festival-caption"><span><small>{subtitle}</small><strong>{title}</strong></span><ArrowUpRight data-icon-size="feature" aria-hidden="true" /></span>
        </button>)}
      </div>
    </section>

    <section id="sports-recreation" className="cl-section cl-sports" aria-labelledby="cl-sports-title">
      
      <div className="cl-sports-feature"><div className="cl-sports-copy"><span className="cl-sports-mini">OFFLINE. ALL IN.</span><h2 id="cl-sports-title">Less scroll.<br />More <em>play.</em></h2><p>Make time for the game, the team and the good kind of tired.</p><button type="button" className="cl-light-button" onClick={() => open('football')}>Watch the match <Play data-icon-size="default" fill="currentColor" aria-hidden="true" /></button></div><button type="button" className="cl-sports-image mec-video-frame" onClick={() => open('football')} aria-label="Watch football at MEC"><Photo item={byId('football')} /><span className="cl-round-play"><VideoPlayGlyph /></span></button></div>
    </section>

    <section id="campus-spaces" className="cl-section cl-spaces" aria-labelledby="cl-spaces-title">
      <div className="cl-heading-row"><div><h2 id="cl-spaces-title">Room to think.<br /><em>Space to grow.</em></h2></div><button type="button" className="cl-text-link" onClick={() => open('tour')}>Take the campus tour <ArrowUpRight data-icon-size="default" aria-hidden="true" /></button></div>
      <button type="button" className="cl-spaces-panorama mec-video-frame" onClick={() => open('tour')} aria-label="Play the MEC campus tour"><Photo item={byId('tour')} sizes="95vw" /><div><span>MADRAS ENGINEERING COLLEGE</span><p>A look around your<br />next chapter.</p></div><span className="cl-round-play"><VideoPlayGlyph /></span></button>
      <div className="cl-space-index">{[['01','Learn','Classrooms & learning spaces'],['02','Build','AI labs & project spaces'],['03','Focus','Library & independent study'],['04','Connect','The spaces between classes']].map(([n,title,desc])=><div key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></div>)}</div>
    </section>

    <section id="student-stories" className="cl-section cl-stories" aria-labelledby="cl-stories-title">
      <div className="cl-heading-row"><div><h2 id="cl-stories-title">Campus life.<br /><em>In their words.</em></h2></div><p className="cl-heading-note">Student voices, everyday moments,<br />and the people behind them.</p></div>
      <div className="cl-testimonial-controls"><span>Voices & moments from MEC</span><div><button type="button" aria-label="Previous testimonials" onClick={() => testimonialRail.current?.scrollBy({left: -380, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowRight data-icon-size="default" style={{transform:'rotate(180deg)'}} aria-hidden="true" /></button><button type="button" aria-label="Next testimonials" onClick={() => testimonialRail.current?.scrollBy({left: 380, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowRight data-icon-size="default" aria-hidden="true" /></button></div></div>
      <div className="cl-testimonial-wall" ref={testimonialRail}>
        {campusStudentQuotes.map((entry,index) => <div className={`cl-testimonial-column cl-testimonial-column-${index}`} key={entry.video}>
          <button type="button" className="cl-testimonial-video mec-video-frame" onClick={() => open(entry.video)} aria-label={`Watch ${byId(entry.video).title}`}><Photo item={byId(entry.video)} sizes="(max-width: 750px) 90vw, 30vw" /><span className="cl-testimonial-video-label">{index === 0 ? 'STUDENT VOICES' : 'CAMPUS STORIES'}</span><span className="cl-round-play"><VideoPlayGlyph /></span><strong>{byId(entry.video).title}</strong></button>
          <figure className={`cl-testimonial-quote cl-testimonial-${entry.colour}`}><span aria-hidden="true" className="cl-testimonial-quote-mark">“</span><blockquote>{entry.quote}</blockquote><figcaption><span className="cl-testimonial-avatar" aria-hidden="true">{entry.name.split(' ').map(part=>part[0]).join('')}</span><span><strong>{entry.name}</strong><small>{entry.course}</small></span></figcaption></figure>
          {entry.photo && <button type="button" className="cl-testimonial-photo" onClick={() => setSelected({...byId(entry.photo!),video:undefined})} aria-label={`View photo: ${byId(entry.photo).title}`}><Photo item={byId(entry.photo)} sizes="(max-width: 750px) 90vw, 30vw" /><span>{entry.photo === 'community' ? 'The people make the place.' : 'A moment worth keeping.'}<ArrowUpRight data-icon-size="default" aria-hidden="true" /></span></button>}
        </div>)}
      </div>
      <p className="cl-testimonial-source">Student quotes from <a href="https://www.madrascollege.ac.in/" target="_blank" rel="noreferrer">MEC’s community stories <ArrowUpRight data-icon-size="small" aria-hidden="true" /></a>.</p>
    </section>

    <section id="student-support" className="cl-section cl-support" aria-labelledby="cl-support-title">
      <div className="cl-support-intro"><span className="cl-support-heart"><Heart data-icon-size="large" aria-hidden="true" /></span><h2 id="cl-support-title">You don’t have to<br /><em>figure it out alone.</em></h2><p>From a small question to a bigger conversation, start by reaching out.</p><Link href="/contact-us#get-in-touch" className="cl-dark-button">Let’s talk <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link></div>
      <div className="cl-support-accordion">{support.map((item,index)=><details key={item.title} name="campus-support" open={index===0}><summary><span>0{index+1}</span>{item.title}<Plus data-icon-size="default" aria-hidden="true" /></summary><div><p>{item.text}</p>{item.href.startsWith('/')?<Link href={item.href} className="cl-text-link">{item.link}<ArrowUpRight data-icon-size="small" aria-hidden="true" /></Link>:<a href={sitePath(item.href)} className="cl-text-link" target="_blank" rel="noreferrer">{item.link}<ArrowUpRight data-icon-size="small" aria-hidden="true" /></a>}</div></details>)}</div>
    </section>



    <section id="visit-campus" className="cl-section cl-visit" aria-labelledby="cl-visit-title">
      <div className="cl-visit-top"><span><MapPin data-icon-size="small" aria-hidden="true" /> Vellarai, Chennai</span></div>
      <div className="cl-visit-main"><h2 id="cl-visit-title">Come for a look.<br /><em>Picture yourself here.</em></h2><MoveUpRight aria-hidden="true" /></div>
      <div className="cl-visit-bottom"><p>Walk around. Meet the team. Ask your questions.<br />Contact us to arrange a suitable time for your visit.</p><div><Link className="cl-dark-button" href="/contact-us#get-in-touch">Plan your visit <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link><a className="cl-text-link" href="https://www.google.com/maps/dir/?api=1&destination=Madras+Engineering+College+Vellarai+Tamil+Nadu" target="_blank" rel="noreferrer">Get directions <ArrowRight data-icon-size="default" aria-hidden="true" /></a></div></div>
    </section>
    <MediaModal item={selected} close={()=>setSelected(null)} />
  </div>;
}
