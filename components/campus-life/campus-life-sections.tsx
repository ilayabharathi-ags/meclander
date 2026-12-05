'use client';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';

import { sitePath } from '@/lib/site-path';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Play, X, Plus, GitBranch, Code2, Rocket, Music2, Trophy, Gamepad2, BedDouble, Utensils, Shirt, MapPin, Heart, MoveUpRight } from 'lucide-react';
import { clubs, media, support, type CampusMedia } from './content';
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
  const [club, setClub] = useState<number | null>(0);
  const foodRail = useRef<HTMLDivElement>(null);
  const foodPhotos = [
    // Unsplash: Mario Raj (ysmeQt1dzcw), Zoshua Colah (3qHDm3IQCUs), Alaap D (Fv3uNhZVMJU).
    {name:"Chicken Biryani",id:'photo-1631515243349-e0cb75fb8d3a',alt:'Biryani rice with chicken and fragrant spices'},
    {name:"Masala Dosa",id:'photo-1743615467204-8fdaa85ff2db',alt:'Golden masala dosa served with chutneys and sambar'},
    {name:"South Indian Breakfast",id:'photo-1665660710687-b44c50751054',alt:'A South Indian breakfast spread with dosa and accompaniments'},
    {name:"Curry & Rice","id": "photo-1585937421612-70a008356fbe", "alt": "Indian curries served with rice", "source": "https://unsplash.com/photos/ZN-TT10kf4o"},
    {name:"Banana Leaf Meals","id": "photo-1625398407796-82650a8c135f", "alt": "South Indian meal served on a banana leaf", "source": "https://unsplash.com/photos/yCIcDyKm440"},
    {name:"Indian Feast","id": "photo-1728910156510-77488f19b152", "alt": "Sharing a spread of Indian dishes", "source": "https://unsplash.com/photos/DUOpUlw4uLY"},
    {name:"Samosas","id": "photo-1601050690597-df0568f70950", "alt": "Golden samosas with green chillies", "source": "https://unsplash.com/photos/8T9AVksyt7s"},
    {name:"Dosa & Chutneys","id": "photo-1668236543090-82eba5ee5976", "alt": "Crisp dosa with chutneys and sambar", "source": "https://unsplash.com/photos/5oF7d_hPJG4"},
    {name:"Dosa & Sambar","id": "photo-1694849789325-914b71ab4075", "alt": "Dosa served on a banana leaf with sambar", "source": "https://unsplash.com/photos/VIqcVqZ1uxM"},
    {name:"Flavours of India","id": "photo-1682862279256-b2a9e4f3d22c", "alt": "A colourful spread of Indian food", "source": "https://unsplash.com/photos/YNfDiSsuU_E"},
    {name:"Curry & Naan","id": "photo-1565557623262-b51c2513a641", "alt": "Curry served with naan bread", "source": "https://unsplash.com/photos/ZSukCSw5VV4"},
    {name:"Biryani","id": "photo-1589302168068-964664d93dc0", "alt": "Fragrant biryani with herbs", "source": "https://unsplash.com/photos/0j4bisyPo3M"},
    {name:"Creamy Curry","id": "photo-1606471191009-63994c53433b", "alt": "Creamy curry in a copper bowl", "source": "https://unsplash.com/photos/tG9eGRhaSXE"},
    {name:"Paneer Curry","id": "photo-1631452180539-96aca7d48617", "alt": "Paneer curry with rice and bread", "source": "https://unsplash.com/photos/gml9g1kRQcM"},
    {name:"Carrot Halwa","id": "photo-1517244683847-7456b63c5969", "alt": "Indian carrot dessert topped with nuts", "source": "https://unsplash.com/photos/Q5mPPGld5Zk"},
    {name:"Rice & Vegetable Sides","id": "photo-1588644525273-f37b60d78512", "alt": "Rice, curries and vegetable sides", "source": "https://unsplash.com/photos/5Q-7kgG7xbo"},
    {name:"Indian Thali","id": "photo-1559561724-732dbca7be1e", "alt": "An Indian thali with bread and rice", "source": "https://unsplash.com/photos/diFM5ohltS4"},
    {name:"Curry with Herbs","id": "photo-1618449840665-9ed506d73a34", "alt": "Curry garnished with herbs and lime", "source": "https://unsplash.com/photos/0wn-DdavPa4"},
    {name:"Clay Pot Biryani","id": "photo-1752673508949-f4aeeaef75f0", "alt": "Biryani in a clay pot with raita", "source": "https://unsplash.com/photos/tPI0nbTSMJY"},
    {name:"Dosa Platter","id": "photo-1743517894265-c86ab035adef", "alt": "Dosa with chutney on a banana leaf", "source": "https://unsplash.com/photos/zKmzgVixk_I"},
  ];
  const testimonialRail = useRef<HTMLDivElement>(null);
  const icons = [GitBranch, Code2, Rocket, Music2, Trophy, Gamepad2];
  const byId = (id: string) => media.find(item => item.id === id)!;
  const open = (id: string) => setSelected(byId(id));

  return <div className="cl-page">

    <section id="clubs-communities" className="cl-section cl-clubs" aria-labelledby="cl-clubs-title">
      <div className="cl-heading-row"><div><h2 id="cl-clubs-title">Find your people.<br /><em>Do your thing.</em></h2></div><p className="cl-heading-note">A shared interest can be the start<br />of a very good friendship.</p></div>
      <div className="cl-community-layout">
        <figure className="cl-community-photo">
          <Photo item={byId('community')} sizes="(max-width: 750px) 92vw, 45vw" />
          <figcaption><span>THE BEST PART? THE PEOPLE.</span><p>Different interests.<br />One campus.</p></figcaption>
        </figure>
        <div className="cl-community-list">{clubs.map((item, index) => { const Icon = icons[index]; const expanded = club === index; return <article className="cl-community-item" key={item.name} data-open={expanded}>
          <h3><button type="button" id={`club-trigger-${index}`} aria-expanded={expanded} aria-controls={`club-panel-${index}`} onClick={() => setClub(expanded ? null : index)}><span className="cl-community-number">0{index + 1}</span><Icon size={22} strokeWidth={1.5} aria-hidden="true" /><span>{item.name}</span><Plus data-icon-size="default" className={expanded ? 'cl-turned' : ''} aria-hidden="true" /></button></h3>
          <div id={`club-panel-${index}`} aria-labelledby={`club-trigger-${index}`} hidden={!expanded} className="cl-community-detail"><span>{item.topics}</span><p>{item.detail}</p><Link href="/contact-us#get-in-touch" className="cl-text-link">Find out more <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link></div>
        </article>; })}</div>
      </div>
    </section>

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

    <section id="hostel-dining" className="cl-section cl-living" aria-labelledby="cl-living-title">
      <div className="cl-living-layout"><div className="cl-living-heading"><h2 id="cl-living-title">Settle in.<br />Eat well.<br /><em>Feel at home.</em></h2><p>A place to recharge between everything else. Get to know the practical side of living at MEC.</p><Link href="/contact-us#get-in-touch" className="cl-text-link">Ask about residential life <ArrowUpRight data-icon-size="default" aria-hidden="true" /></Link></div>
      <div className="cl-living-details"><article><BedDouble data-icon-size="large" aria-hidden="true" /><div><span>YOUR OWN CORNER</span><h3>Space to settle.</h3><p>Air-conditioned hostel accommodation, with room to study, relax and spend time with friends.</p></div></article><article><Utensils data-icon-size="large" aria-hidden="true" /><div><span>AROUND THE TABLE</span><h3>Something to look forward to.</h3><p>Multi-cuisine dining brings variety to everyday meals. Ask the team about current meal plans and dietary needs.</p></div></article><article><Shirt data-icon-size="large" aria-hidden="true" /><div><span>THE EVERYDAY ESSENTIALS</span><h3>A little less to juggle.</h3><p>Laundry facilities and medical support are part of the residential offering. Confirm room options, fees and arrangements with the team.</p></div></article></div></div>
    </section>

    <section id="canteen-dining" className="cl-section cl-canteen" aria-labelledby="cl-canteen-title">
      <div className="cl-heading-row"><div><h2 id="cl-canteen-title">Good food.<br /><em>Great company.</em></h2></div><p className="cl-heading-note">Canteen & café at MEC.<br />A little break. A lot to catch up on.</p></div>
      <div className="cl-canteen-layout">
        <div className="cl-canteen-art"><span className="cl-canteen-sticker">MEET YOU AT THE TABLE ↗</span><div className="cl-canteen-place"><Utensils className="cl-canteen-cutlery" /><div className="cl-canteen-plate"><span>ON THE MENU</span><strong>Eat.<br /><em>Chat.</em><br />Repeat.</strong><span>THE CAMPUS CAFÉ</span></div></div><span className="cl-canteen-art-note">The best conversations happen over food.</span><ul className="cl-food-health-pills" aria-label="Food preparation"><li>No Ajinomoto</li><li>No added flavours</li><li>No added colours</li></ul></div>
        <div className="cl-dining-editorial">
          <figure className="cl-food-showcase">
            <div className="cl-food-rail" ref={foodRail} aria-label="Food photo gallery">
              {foodPhotos.map(photo=><div className="cl-food-slide" key={photo.id}><Image src={`https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=1000&q=85`} alt={photo.alt} fill unoptimized sizes="(min-width:1024px) 400px, (min-width:768px) 360px, (min-width:640px) 280px, 250px" style={{objectFit:'cover'}} /><span className="cl-food-name">{photo.name}</span></div>)}
            </div>
          </figure>
        </div>
      </div>
    </section>



    <section id="student-stories" className="cl-section cl-stories" aria-labelledby="cl-stories-title">
      <div className="cl-heading-row"><div><h2 id="cl-stories-title">Campus life.<br /><em>In their words.</em></h2></div><p className="cl-heading-note">Student voices, everyday moments,<br />and the people behind them.</p></div>
      <div className="cl-testimonial-controls"><span>Voices & moments from MEC</span><div><button type="button" aria-label="Previous testimonials" onClick={() => testimonialRail.current?.scrollBy({left: -380, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowRight data-icon-size="default" style={{transform:'rotate(180deg)'}} aria-hidden="true" /></button><button type="button" aria-label="Next testimonials" onClick={() => testimonialRail.current?.scrollBy({left: 380, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowRight data-icon-size="default" aria-hidden="true" /></button></div></div>
      <div className="cl-testimonial-wall" ref={testimonialRail}>
        {[
          {video:'students', quote:'My hostel gang feels like family', name:'Priya', course:'AI & Data Science', colour:'lavender', photo:'community'},
          {video:'student-life', quote:'We brainstorm, prototype, and pitch like actual founders.', name:'Pon Mareeswaran', course:'Computer Science & Engineering', colour:'lime', photo:null},
          {video:'slice', quote:'Pure fun, zero dull moments.', name:'Maheshwari', course:'Computer Science & Engineering', colour:'peach', photo:'pongal'},
        ].map((entry,index) => <div className={`cl-testimonial-column cl-testimonial-column-${index}`} key={entry.video}>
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
