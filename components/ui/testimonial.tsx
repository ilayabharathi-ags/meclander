"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { useRef } from "react";

const testimonials = [
  { name: "Guillermo Rauch", role: "CEO of Enigma", quote: "Hypersphere has been a game-changer for us. Their service is top-notch and their team is incredibly responsive.", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=687&auto=format&fit=crop", tone: "light", size: "large" },
  { name: "Rika Shinoda", role: "CEO of Kintsugi", quote: "We've seen incredible results with Hypersphere. Their expertise and dedication stand apart.", image: "https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?q=80&w=687&auto=format&fit=crop", tone: "blue", size: "small" },
  { name: "Reacher", role: "CEO of OdeaoLabs", quote: "Their team is highly professional, and their innovative solutions have truly transformed the way we operate.", image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=1021&auto=format&fit=crop", tone: "dark", size: "medium" },
  { name: "John", role: "CEO of Labsbo", quote: "We're extremely satisfied. Their expertise and dedication have exceeded our expectations.", image: "https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=687&auto=format&fit=crop", tone: "dark", size: "medium" },
  { name: "Steven Sunny", role: "CEO of Boxefi", quote: "Their customer support is absolutely exceptional. They are always available and incredibly helpful.", image: "https://images.unsplash.com/photo-1740102074295-c13fae3e4f8a?q=80&w=687&auto=format&fit=crop", tone: "dark", size: "medium" },
  { name: "Maya Thompson", role: "Founder of Northstar", quote: "They have been a key partner in our growth journey.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop", tone: "blue", size: "small" },
  { name: "Paul Brauch", role: "CTO of Spectrum", quote: "Their exceptional service, deep expertise and commitment to excellence have made a significant impact on our business.", image: "https://images.unsplash.com/photo-1590086782957-93c06ef21604?q=80&w=687&auto=format&fit=crop", tone: "light", size: "large" },
] as const;

const revealVariants = {
  visible: (index: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: index * 0.12, duration: 0.5 } }),
  hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
};

function TestimonialCard({ item, index }: { item: (typeof testimonials)[number]; index: number }) {
  const tone = item.tone === "blue" ? "bg-blue-600 text-white" : item.tone === "dark" ? "bg-[#111] text-white" : "bg-white text-black";
  const flex = item.size === "large" ? "lg:flex-[7]" : item.size === "small" ? "lg:flex-[3]" : "lg:flex-1";
  return (
    <TimelineContent animationNum={index} customVariants={revealVariants} className={`${flex} relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-lg border border-gray-200 p-5 ${tone}`}>
      {item.tone === "light" && <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f18_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f18_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />}
      <article className="relative mt-auto">
        <p className="text-sm leading-relaxed 2xl:text-base">“{item.quote}”</p>
        <div className="flex items-end justify-between gap-4 pt-5">
          <div><h3 className="text-lg font-semibold lg:text-xl">{item.name}</h3><p className="text-sm opacity-70 lg:text-base">{item.role}</p></div>
          <img src={item.image} alt={item.name} className="h-14 w-14 shrink-0 rounded-xl object-cover lg:h-16 lg:w-16" />
        </div>
      </article>
    </TimelineContent>
  );
}

export default function ClientFeedback() {
  const testimonialRef = useRef<HTMLElement>(null);
  return (
    <main className="w-full bg-white">
      <section ref={testimonialRef} className="container relative mx-auto min-h-screen rounded-lg bg-white py-14 text-black">
        <article className="mx-auto max-w-screen-md space-y-2 text-center">
          <TimelineContent as="h2" className="text-3xl font-medium xl:text-4xl" animationNum={0} customVariants={revealVariants}>Trusted by startups and the world&apos;s largest companies</TimelineContent>
          <TimelineContent as="p" className="mx-auto text-gray-500" animationNum={1} customVariants={revealVariants}>Let&apos;s hear how our clients feel about our service</TimelineContent>
        </article>
        <div className="flex w-full flex-col gap-2 px-4 pb-20 pt-10 lg:grid lg:grid-cols-3 lg:px-10">
          <div className="flex h-full flex-col gap-2"><TestimonialCard item={testimonials[0]} index={0} /><TestimonialCard item={testimonials[1]} index={1} /></div>
          <div className="flex h-full flex-col gap-2"><TestimonialCard item={testimonials[2]} index={2} /><TestimonialCard item={testimonials[3]} index={3} /><TestimonialCard item={testimonials[4]} index={4} /></div>
          <div className="flex h-full flex-col gap-2"><TestimonialCard item={testimonials[5]} index={5} /><TestimonialCard item={testimonials[6]} index={6} /></div>
        </div>
        <div className="absolute bottom-4 left-[5%] z-[2] h-16 w-[90%] border-b-2 border-[#e6e6e6] md:left-0 md:w-full"><div className="relative mx-auto h-full w-full before:absolute before:-bottom-2 before:-left-2 before:h-4 before:w-4 before:border before:border-gray-300 before:bg-white before:shadow-sm after:absolute after:-bottom-2 after:-right-2 after:h-4 after:w-4 after:border after:border-gray-300 after:bg-white after:shadow-sm" /></div>
      </section>
    </main>
  );
}
