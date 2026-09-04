"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqItems = [
  {
    id: "item-1",
    question: "What is the total fee for my B.E./B.Tech course?",
    answer: "The applicable programme fee depends on the selected course and admission category. The admissions team will provide the current fee structure and included academic charges before enrolment.",
  },
  {
    id: "item-2",
    question: "Can I pay the fees semester-wise or in installments?",
    answer: "Available payment schedules are explained during counselling. Contact the admissions team to confirm the semester-wise or instalment options applicable to your programme.",
  },
  {
    id: "item-3",
    question: "Are scholarships available for academic and sports merit?",
    answer: "Eligible students can be considered for scholarships based on the college's current academic, sports and admissions criteria. Supporting records may be required.",
  },
  {
    id: "item-4",
    question: "Can I apply for an education loan?",
    answer: "Students may apply for education loans through eligible banks and financial institutions. Coverage can vary and may include tuition and other approved education-related expenses.",
  },
  {
    id: "item-5",
    question: "What is the MEC admission process?",
    answer: "Begin with the online application, submit the requested academic information, and complete the eligibility verification and counselling steps shared by the MEC admissions team.",
  },
];

export default function FAQs() {
  return (
    <section className="flex min-h-screen items-center bg-white py-16 md:py-24">
      <div className="mec-footer-inner">
        <div className="grid gap-10 md:grid-cols-5 md:gap-16">
          <div className="md:col-span-2">
            <h2 className="text-5xl font-black tracking-[-.055em] text-foreground md:text-7xl">FAQs</h2>
            <p className="mt-5 max-w-sm text-balance text-lg leading-7 text-muted-foreground">
              Everything students and parents need to know about MEC.
            </p>
            <p className="mt-7 hidden max-w-sm leading-7 text-muted-foreground md:block">
              Can&apos;t find what you&apos;re looking for? Reach out to our{" "}
              <a href="mailto:info@madrascollege.ac.in" className="font-medium text-primary hover:underline">
                admissions team
              </a>{" "}
              for assistance.
            </p>
          </div>

          <div className="md:col-span-3">
            <Accordion type="single" collapsible>
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-b border-black/15">
                  <AccordionTrigger className="cursor-pointer py-7 text-left text-base font-semibold hover:no-underline md:text-xl">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <BlurredStagger text={item.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <p className="mt-2 text-muted-foreground md:hidden">
            Can&apos;t find what you&apos;re looking for? Contact our{" "}
            <a href="mailto:info@madrascollege.ac.in" className="font-medium text-primary hover:underline">
              admissions team
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}

export function BlurredStagger({ text = "Built by MEC." }: { text: string }) {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.015 } },
  };
  const letterAnimation = {
    hidden: { opacity: 0, filter: "blur(10px)" },
    show: { opacity: 1, filter: "blur(0px)" },
  };

  return (
    <div className="w-full">
      <motion.p
        variants={container}
        initial="hidden"
        animate="show"
        className="whitespace-normal break-words text-base leading-relaxed text-black/65"
      >
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letterAnimation}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
