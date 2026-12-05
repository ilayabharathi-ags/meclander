"use client";

import { HelpCircle } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./faq-content";

export default function FAQSection() {
  const [openQuestions, setOpenQuestions] = useState<string[]>([faqs[0].question]);

  return (
    <section className="home-faq-section w-full" aria-labelledby="home-faq-heading">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-14 text-center lg:mb-20">
          <span className="mb-4 inline-flex rounded-full bg-accent/10 p-3" aria-hidden="true">
            <HelpCircle className="size-8 text-muted-foreground" aria-hidden="true" />
          </span>
          <p className="home-section-label">Questions &amp; answers</p>
          <h2 id="home-faq-heading" className="mb-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl md:text-5xl">
            Frequently Asked<br /><span className="home-heading-highlight">Questions</span>
          </h2>
          <p className="home-intro-description text-sm text-muted-foreground sm:text-base md:text-lg">
            Everything you need to know about our library
          </p>
        </header>
        <Accordion className="home-faq-list" value={openQuestions} onValueChange={setOpenQuestions} multiple={false}>
          {faqs.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger
                className="items-center text-lg font-semibold hover:no-underline"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpenQuestions([question]);
                }}
              >
                {question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
