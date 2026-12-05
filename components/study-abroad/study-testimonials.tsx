import { Testimonial } from '@/components/ui/design-testimonial';

export default function StudyTestimonials() {
 return <section id="study-testimonials" aria-label="Testimonials" className="bg-card px-[var(--mec-page-gutter)] py-12 text-foreground">
  <p className="text-xs text-muted-foreground">Sample reviews from the supplied design.</p>
  <Testimonial />
 </section>;
}
