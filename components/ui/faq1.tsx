import { Minus, Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPageJsonLd } from "@/lib/seo";
import { faqs } from "./faq-content";
import "./faq1.css";

export default function FAQSection({ programFaqs = [] }: { programFaqs?: typeof faqs } = {}) {
  const items = [...programFaqs, ...faqs];
  return (
    <section id="faq" className="home-faq-section home-faq-light w-full scroll-mt-24" aria-labelledby="home-faq-heading">
      <JsonLd data={faqPageJsonLd(items)} />
      <div className="mec-container">
        <header className="mb-12 text-center lg:mb-16">
          <p className="home-section-label">Questions &amp; answers</p>
          <h2 id="home-faq-heading" className="mb-4">
            Frequently Asked<br /><span className="home-heading-highlight">Questions</span>
          </h2>
          <p className="home-intro-description text-muted-foreground">
            Everything you need to know about admissions, programs, and campus life at MEC.
          </p>
        </header>
        <Accordion className="home-faq-list" multiple={false}>
          {items.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="items-center hover:no-underline">
                <span className="home-faq-question">{question}</span>
                <Plus className="home-faq-icon home-faq-icon-plus" aria-hidden="true" />
                <Minus className="home-faq-icon home-faq-icon-minus" aria-hidden="true" />
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
