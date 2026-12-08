'use client';

import { StaggerTestimonialsDeck, type StaggerTestimonialItem } from '@/components/ui/stagger-testimonials';
import { sitePath } from '@/lib/site-path';
import './cse-testimonials.css';

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  description: string;
};

const portraitPool = [
  '/images/learning-journey/year-1.jpg',
  '/images/learning-journey/year-3.jpg',
  '/images/learning-journey/year-2.jpg',
  '/images/learning-journey/year-4.jpg',
];

const extraStudentVoices: Omit<StaggerTestimonialItem, 'tempId'>[] = [
  {
    testimonial:
      'Weekly code reviews and mentor clinics turned our rough prototypes into systems ready for production.',
    by: 'Kavya, B.E. CSE (AI & ML)',
    imgSrc: sitePath('/images/learning-journey/year-4.jpg'),
  },
  {
    testimonial:
      'Building Linux pipelines and distributed APIs in Year 02 prepared me directly for engineering internships.',
    by: 'Rohan, B.Tech Information Technology',
    imgSrc: sitePath('/images/learning-journey/year-3.jpg'),
  },
  {
    testimonial:
      'The entrepreneurship lab helped our team take a weekend hack into a product real students use daily.',
    by: 'Divya, B.E. CSBS',
    imgSrc: sitePath('/images/learning-journey/year-1.jpg'),
  },
  {
    testimonial:
      'Every semester ends with working software we can demo live instead of memorising textbook theory.',
    by: 'Arjun, B.E. CSE (Cyber Security)',
    imgSrc: sitePath('/images/learning-journey/year-2.jpg'),
  },
  {
    testimonial:
      'Faculty mentors push us to reason about architecture trade-offs and debug real production failures.',
    by: 'Meera, B.E. CSE',
    imgSrc: sitePath('/images/learning-journey/year-4.jpg'),
  },
  {
    testimonial:
      'Open-source sprint weeks taught our squad git workflows, code profiling, and shipping discipline.',
    by: 'Karthik, B.Tech AI & DS',
    imgSrc: sitePath('/images/learning-journey/year-2.jpg'),
  },
  {
    testimonial:
      'Pair-programming labs in Semester 1 took away all hesitation around algorithms and Linux tooling.',
    by: 'Sneha, B.E. CSE',
    imgSrc: sitePath('/images/learning-journey/year-1.jpg'),
  },
  {
    testimonial:
      'Deploying our student team cloud service in Year 03 gave me real confidence in technical interviews.',
    by: 'Vikram, B.E. CSE (Cyber Security)',
    imgSrc: sitePath('/images/learning-journey/year-3.jpg'),
  },
];

export default function CseTestimonials({ entries }: { entries: Testimonial[] }) {
  const deckItems: StaggerTestimonialItem[] = [
    ...entries.map((entry, idx) => ({
      tempId: idx,
      testimonial: entry.quote,
      by: `${entry.name}, ${entry.role}`,
      imgSrc: sitePath(portraitPool[idx % portraitPool.length]),
    })),
    ...extraStudentVoices.map((item, idx) => ({
      ...item,
      tempId: entries.length + idx,
    })),
  ];

  // Center index 0 ("Priya") cleanly with odd-symmetric neighbor depth (-5..0..+5)
  const mid = Math.floor(deckItems.length / 2);
  const rotatedDeck =
    deckItems.length >= 7
      ? [...deckItems.slice(mid + 1), ...deckItems.slice(0, mid + 1)]
      : deckItems;

  return (
    <section className="cse-testimonials" aria-labelledby="cse-testimonials-heading">
      <header className="cse-testimonials__heading">
        <p className="type-eyebrow">Testimonials</p>
        <h2 id="cse-testimonials-heading">
          What our <span>students say</span>
        </h2>
      </header>

      <StaggerTestimonialsDeck items={rotatedDeck} />
    </section>
  );
}
