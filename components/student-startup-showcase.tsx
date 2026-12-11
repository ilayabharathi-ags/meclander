'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import './student-startup-showcase.css';

type StartupStory = {
  project: string;
  description: string;
  logo?: string;
  student?: string;
  designation?: string;
  department?: string;
  academicYear?: string;
  launchDate?: string;
  href: string;
  linkLabel?: string;
};

const stories: StartupStory[] = [
  {
    project: 'CampusOne',
    description: 'The MEC campus app lets students order from the canteen, pay with an in-app wallet and track their orders.',
    logo: 'https://play-lh.googleusercontent.com/3mGsC9f4tP4zQjZe97PzvU0xcF7xtYcgpzyNmN9u7eyKdKaMMqPhdQlX7ImyXtgfX8leNkwvOAm1u7x1tETYHw=s112',
    href: 'https://play.google.com/store/apps/details?id=com.mec.campusone',
  },
];

const galleryImages = [
  { src: '/images/book-mockup.png', alt: 'Editorial book mockup' },
];

export default function StudentStartupShowcase() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[number] | null>(null);

  return (
    <section id="student-startups" className="student-startups" aria-label="Student founder imagery">
      <div className="student-startups__inner">
        <div className="student-startups__layout">
          <div className="student-startups__visual" aria-label="Student founder images">
            <button className="student-startups__portrait" type="button" onClick={() => setSelectedImage(galleryImages[0])}>
              <img src={galleryImages[0].src} alt={galleryImages[0].alt} />
            </button>
            <p className="student-startups__visual-caption">MEC / STUDENT BUILDERS</p>
          </div>
        </div>
      </div>
      {selectedImage && <div className="student-startups__lightbox" role="dialog" aria-modal="true" aria-label={selectedImage.alt} onClick={() => setSelectedImage(null)}><img src={selectedImage.src} alt={selectedImage.alt} /><button type="button" aria-label="Close image" onClick={() => setSelectedImage(null)}><X size={24} /></button></div>}
    </section>
  );
}
