'use client';

import { sitePath } from '@/lib/site-path';
import { useRef, useState } from 'react';

const faqs = [
  { question: 'Where can I explore the programs?', answer: <>Visit our <a className="underline" href={sitePath("/programs")}>Programs page</a> to compare the six engineering pathways. Contact us to discuss the one that interests you.</> },
  { question: 'How do I ask about admissions or fees?', answer: <>Choose Admissions in the enquiry form below and include your questions. The team can share the applicable eligibility, fee and application details.</> },
  { question: 'Can I visit the campus?', answer: <>Contact the team through WhatsApp to arrange a campus visit and confirm availability before travelling.</> },
  { question: 'Where is Madras Engineering College located?', answer: <>MEC is on Tambaram Road, Vellarai (Chennai Metropolitan Area), Tamil Nadu – 602105, India. Use the map below to find the campus and get directions.</> },
  { question: 'How can I call the college?', answer: <>Call <a className="underline" href="tel:+917002080020">+91 70020 80020</a> to speak with the team about programs, admissions or a campus visit.</> },
  { question: 'Can I contact MEC on WhatsApp?', answer: <>Yes. Use the Open WhatsApp link below or the WhatsApp button on this page to start a conversation with the team.</> },
  { question: 'How does the enquiry form work?', answer: <>Enter your name, email, topic and message, then choose Prepare enquiry. Review the message and select Continue to WhatsApp to send it through WhatsApp.</> },
  { question: 'Does preparing an enquiry send it automatically?', answer: <>No. Preparing an enquiry creates a preview on this page. You still need to continue to WhatsApp and send the message yourself.</> },
  { question: 'What should I include in my enquiry?', answer: <>Mention the program or topic you are interested in and the specific questions you would like answered. For admissions, you can also mention your current qualification and intended intake.</> },
  { question: 'Where can I learn more about MEC?', answer: <>Visit the <a className="underline" href={sitePath("/about")}>About page</a> for an introduction to MEC and its approach to learning through projects and practical experience.</> },
  { question: 'How do I begin the application process?', answer: <> <a className="underline" href={sitePath("/contact-us?interest=Admissions")}>Contact the admissions team</a> for current application instructions and required documents.</> },
  { question: 'How can I check eligibility for a program?', answer: <>Tell the admissions team which program interests you and your current qualification. Ask them to confirm the eligibility requirements for your intended intake.</> },
  { question: 'Where can I confirm application dates?', answer: <>Contact the admissions team for the current application schedule and deadlines before planning your submission.</> },
  { question: 'How can I find out about scholarships or education loans?', answer: <>Ask the admissions team about currently available options, eligibility, supporting documents and the relevant application process.</> },
  { question: 'Can I ask about accommodation or transport?', answer: <>Yes. Include your accommodation or transport questions in your enquiry so the team can confirm current availability, arrangements and costs.</> },
  { question: 'Where can I learn about placements and internships?', answer: <>Explore the <a className="underline" href={sitePath("/placements")}>Placements page</a> and contact MEC for current information about career preparation, internships and recruitment opportunities.</> },
  { question: 'How can I explore startup opportunities?', answer: <>Visit the <a className="underline" href={sitePath("/startup")}>Start Up page</a>. Share your idea or area of interest with the team to ask about current entrepreneurship activities and available support.</> },
  { question: 'Who can I contact about studying abroad?', answer: <>Explore the <a className="underline" href={sitePath("/study-abroad")}>Study Abroad page</a>, then send an enquiry about your higher-study interests and ask what guidance is currently available.</> },
  { question: 'Where can I find out about campus life?', answer: <>Visit the <a className="underline" href={sitePath("/campus-life")}>Campus Life page</a> for an introduction to the community. Contact the team to ask about current student activities or arrange a visit.</> },
  { question: 'How can our organisation hire or collaborate with MEC students?', answer: <>Visit the <a className="underline" href={sitePath("/placements")}>Placements page</a> or <a className="underline" href={sitePath("/contact-us")}>contact MEC</a> to discuss recruitment, internships or industry projects.</> },
];

export default function ContactFaq() {
  const [showAll, setShowAll] = useState(false);
  const firstNewQuestion = useRef<HTMLElement>(null);
  const toggleButton = useRef<HTMLButtonElement>(null);

  return (
    <section className="page-wrap contact-faq" aria-labelledby="contact-faq-title">
      <div className="contact-faq-heading">
        <p className="eyebrow">Before you get in touch</p>
        <h2 id="contact-faq-title">A few useful<br /><span>starting points.</span></h2>
      </div>
      <div id="contact-faq-list">
        {faqs.slice(0, showAll ? 20 : 10).map((faq, index) => (
          <details key={faq.question}>
            <summary ref={index === 10 ? firstNewQuestion : undefined}>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-center gap-4">
        <p className="text-sm text-neutral-500" role="status">Showing {showAll ? 20 : 10} of 20 questions</p>
        <button ref={toggleButton} type="button" className="contact-faq-toggle" aria-controls="contact-faq-list" aria-expanded={showAll} onClick={() => {
          setShowAll(!showAll);
          requestAnimationFrame(() => {
            if (showAll) {
              toggleButton.current?.focus();
              toggleButton.current?.scrollIntoView({ block: 'nearest' });
            } else {
              firstNewQuestion.current?.focus();
            }
          });
        }}>{showAll ? 'Show less' : 'Load more'} <span aria-hidden="true">{showAll ? '−' : '+'}</span></button>
      </div>
    </section>
  );
}
