'use client';

import { sitePath } from '@/lib/site-path';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { campusVideos } from '@/lib/campus-videos';
import './campus-clubs.css';

const clubs = [
  { name: 'Open Source Club', description: 'Build together, share what you learn and turn small contributions into something useful. Find your next project and your people.', film: 7 },
  { name: 'Competitive Coding Club', description: 'Think through challenges, swap approaches and sharpen your problem-solving skills with a community that loves to code.', film: 7 },
  { name: 'Entrepreneurship Club', description: 'Bring an idea, find collaborators and explore what it takes to build something of your own.', film: 6 },
  { name: 'Cultural Club', description: 'Celebrate your creative side through music, dance, drama and festivals. Make memories with the people who make campus feel like home.', film: 4 },
  { name: 'Sports Club', description: 'Find your team, bring your energy and enjoy the game. Make room for friendly competition and moments beyond the classroom.', film: 3 },
  { name: 'Esports Club', description: 'Team up, plan your next move and connect through a shared love of gaming. Good games start with great teammates.', film: 5 },
];

const clubIds = ['open-source-club', 'competitive-coding-club', 'entrepreneurship-club', 'cultural-club', 'sports-club', 'esports-club'];
const clubDetails = [
  { tagline: 'Build something. Share it with everyone.', topics: ['Collaborate', 'Contribute', 'Learn in public'], word: 'OPEN', image: '', alt: '' },
  { tagline: 'A good challenge deserves good company.', topics: ['Problem solving', 'Algorithms', 'Peer learning'], word: 'SOLVE', image: '', alt: '' },
  { tagline: 'Your next idea starts with a conversation.', topics: ['Explore ideas', 'Find collaborators', 'Build prototypes'], word: 'START', image: '', alt: '' },
  { tagline: 'Find your stage. Bring your own energy.', topics: ['Music & dance', 'Drama', 'Festivals'], word: '', image: campusVideos[4].poster, alt: 'Pongal celebrations at MEC' },
  { tagline: 'Different strengths. One team.', topics: ['Team spirit', 'Friendly competition', 'Active campus life'], word: '', image: campusVideos[3].poster, alt: 'Football on the MEC campus' },
  { tagline: 'Find your squad. Make your next move.', topics: ['Teamwork', 'Strategy', 'Gaming community'], word: 'PLAY', image: '', alt: '' },
];

export default function CampusClubs() {
  const photos = [campusVideos[0].poster, campusVideos[7].poster, sitePath('/hero-poster.webp'), campusVideos[4].poster, campusVideos[3].poster, campusVideos[1].poster];
  const photoLabels = ['Student life at MEC', 'Boot camp at MEC', 'The MEC community', 'Pongal at MEC', 'Football at MEC', 'Around the MEC campus'];
  return (
    <div className="club-editorial">
      <header className="club-editorial-intro">
        <p className="club-editorial-eyebrow">STUDENT CLUBS AT MEC</p>
        <div className="club-editorial-title-row"><h2>Life beyond<br />the <span>lecture.</span></h2><p>For the things you love.<br />And the people who get it.</p></div>
        <nav className="club-editorial-nav" aria-label="Explore student clubs">
          {clubs.map((club,index) => <a key={club.name} href={sitePath(`#${clubIds[index]}`)}>{club.name.replace(' Club','')}<ArrowUpRight data-icon-size="small" aria-hidden="true" /></a>)}
        </nav>
      </header>
      {clubs.map((club,index) => <section className={`club-editorial-section club-editorial-${index}`} key={club.name} id={clubIds[index]} aria-labelledby={`${clubIds[index]}-heading`}>
        <div className="club-editorial-section-top"><span>0{index+1}</span><span>{club.name}</span><span>EXPLORE YOUR INTERESTS</span></div>
        <div className="club-editorial-body">
          <figure className="club-editorial-photo">
            <Image src={photos[index]} alt={photoLabels[index]} fill unoptimized sizes="(max-width: 750px) 92vw, 55vw" style={{objectFit:'cover',objectPosition:index===2?'50% 60%':'50% 50%'}} />
            <figcaption>{photoLabels[index]}</figcaption>
          </figure>
          <div className="club-editorial-copy">
            <h2 id={`${clubIds[index]}-heading`}>{club.name.replace(' Club','')}<span>Club.</span></h2>
            <p className="club-editorial-tagline">{clubDetails[index].tagline}</p>
            <p className="club-editorial-description">{club.description}</p>
            <div className="club-editorial-topics">{clubDetails[index].topics.map((topic,i)=><span key={topic}><small>0{i+1}</small>{topic}</span>)}</div>
          </div>
        </div>
      </section>)}
    </div>
  );
}
