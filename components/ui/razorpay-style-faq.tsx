"use client";

import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What makes MEC's AI-native engineering program different?",
    answer: "The curriculum combines core engineering foundations with applied AI, industry-led projects and hands-on product development from the first year.",
  },
  {
    question: "Which undergraduate programs does MEC offer?",
    answer: "MEC offers engineering programs across Computer Science, AI and Data Science, AI and Machine Learning, Business Systems, Information Technology and Cyber Security.",
  },
  {
    question: "How does the admission process work?",
    answer: "Applicants complete the enquiry or application form, submit their academic information and continue through the college's eligibility and counselling process.",
  },
  {
    question: "Are scholarships available for students?",
    answer: "Scholarship opportunities may be available based on academic achievement, merit and other eligibility criteria. The admissions team can confirm current options.",
  },
  {
    question: "Can tuition fees be paid in instalments?",
    answer: "Available payment schedules depend on the selected program and admission category. Speak with the admissions team for the applicable fee plan.",
  },
  {
    question: "What kind of internships can students expect?",
    answer: "Students build practical experience through industry-aligned projects, internship opportunities and exposure to professionals working across modern technology domains.",
  },
  {
    question: "Does MEC provide placement support?",
    answer: "Yes. Career preparation includes skill development, portfolio building, interview readiness and opportunities to connect with recruiting companies.",
  },
  {
    question: "What is student life like at MEC?",
    answer: "Campus life includes technical clubs, cultural events, sports, collaborative projects and student-led activities alongside academics.",
  },
  {
    question: "Can I visit the campus before applying?",
    answer: "Yes. Prospective students and families can contact the admissions team to ask about available campus-visit slots.",
  },
  {
    question: "How can I speak with the admissions team?",
    answer: "Use the Apply Now form or the WhatsApp button on this page to connect with the MEC admissions team.",
  },
];

export default function RazorpayStyleFaq() {
  return (
    <section className="bg-white px-[var(--mec-page-gutter)] py-24 text-slate-900">
      <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 className="max-w-lg text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl lg:sticky lg:top-28 lg:self-start">
          Frequently asked questions
        </h2>

        <div className="border-t border-slate-200">
          {questions.map((item) => (
            <details key={item.question} className="group border-b border-slate-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-lg font-semibold marker:content-none md:text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="size-5 shrink-0 text-slate-600 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl pb-7 pr-12 text-base leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
