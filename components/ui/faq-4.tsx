"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export interface FaqCategorizedProps {
  categories?: Array<{
    name: string;
    faqs: Array<{ question: string; answer: string }>;
  }>;
  description?: string;
  title?: string;
}

const defaultCategories = [
  {
    name: "Fees & Scholarships",
    faqs: [
      {
        question: "What is the total fee for my B.E./B.Tech course?",
        answer: "The applicable programme fee depends on the selected course and admission category. The admissions team will provide the current fee structure and included academic charges before enrolment.",
      },
      {
        question: "Can I pay the fees semester-wise or in installments?",
        answer: "Available payment schedules are explained during counselling. Contact the admissions team to confirm the options applicable to your programme.",
      },
      {
        question: "Are merit scholarships available?",
        answer: "Eligible students can be considered for scholarships based on the college's current academic, sports and admissions criteria.",
      },
    ],
  },
  {
    name: "Admissions",
    faqs: [
      {
        question: "Who can apply for the B.Tech programmes?",
        answer: "Students who meet the current engineering-admissions eligibility requirements can apply. The admissions team will verify academic records and guide each applicant.",
      },
      {
        question: "What is the admission process?",
        answer: "Begin with the online application, submit the requested academic information, and complete the counselling steps shared by the MEC admissions team.",
      },
      {
        question: "Can I apply for an education loan?",
        answer: "Students may apply through eligible banks and financial institutions. Coverage can vary and may include tuition and other approved education-related expenses.",
      },
    ],
  },
  {
    name: "Academics & Careers",
    faqs: [
      {
        question: "What makes MEC AI-native?",
        answer: "AI tools, modern software workflows and project-based learning are integrated throughout the engineering experience instead of being isolated electives.",
      },
      {
        question: "Does MEC support internships and placements?",
        answer: "Students receive employability preparation, portfolio guidance, internship support and opportunities to connect with industry partners.",
      },
      {
        question: "Can students build startups while studying?",
        answer: "Yes. Startup++ supports students who want to validate ideas, build products, find collaborators and learn from founders and mentors.",
      },
    ],
  },
];

export function FaqCategorized({
  title = "Frequently Asked Questions",
  description = "Find answers organized by topic.",
  categories = defaultCategories,
}: FaqCategorizedProps) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : { bounce: 0.05, duration: 0.25, type: "spring" as const };
  const contentTransition = shouldReduceMotion
    ? { duration: 0 }
    : { bounce: 0, duration: 0.25, type: "spring" as const };

  const handleCategoryChange = (index: number) => {
    setActiveCategory(index);
    setOpenIndex(null);
  };

  return (
    <section className="flex min-h-screen items-center bg-[#fbfaf5] py-20">
      <div className="mx-auto w-full max-w-4xl px-6">
        <motion.div
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          className="mb-12 text-center"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          transition={springTransition}
        >
          <h2 className="mb-4 text-3xl font-bold tracking-[-.04em] text-foreground lg:text-5xl">{title}</h2>
          <p className="mx-auto max-w-2xl text-lg text-foreground/70">{description}</p>
        </motion.div>

        <motion.div
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          className="mb-8"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          transition={{ ...springTransition, delay: shouldReduceMotion ? 0 : 0.1 }}
        >
          <div className="flex flex-wrap justify-center gap-2 border-b border-border" role="tablist">
            {categories.map((category, index) => (
              <button
                aria-selected={activeCategory === index}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${activeCategory === index ? "text-[#739900]" : "text-foreground/60 hover:text-foreground"}`}
                key={category.name}
                onClick={() => handleCategoryChange(index)}
                role="tab"
                type="button"
              >
                {category.name}
                {activeCategory === index && (
                  <motion.div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#caff3d]" layoutId="categoryIndicator" transition={springTransition} />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            key={activeCategory}
            transition={springTransition}
          >
            <div className="space-y-4">
              {categories[activeCategory].faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <motion.div
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    className="overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-[#a4cf36]"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    key={faq.question}
                    transition={{ ...springTransition, delay: shouldReduceMotion ? 0 : index * 0.05 }}
                  >
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between p-5 text-left transition-colors hover:bg-black/[.02]"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      type="button"
                    >
                      <h3 className="pr-4 font-medium text-foreground">{faq.question}</h3>
                      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0" transition={springTransition}>
                        <ChevronDown aria-hidden="true" className="h-5 w-5 text-foreground/60" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          animate={{ height: "auto", opacity: 1 }}
                          className="overflow-hidden"
                          exit={{ height: 0, opacity: 0, transition: shouldReduceMotion ? { duration: 0 } : undefined }}
                          initial={shouldReduceMotion ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                          transition={contentTransition}
                        >
                          <div className="px-5 pb-5">
                            <p className="leading-relaxed text-foreground/70">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default FaqCategorized;
