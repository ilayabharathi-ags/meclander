"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Bot, BriefcaseBusiness, Code, Database, ShieldCheck } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface Service { number: string; title: string; description: string; icon: React.ElementType; gradient: string }

const services: Service[] = [
  { number: "001", title: "Computer Science & Engineering", description: "Build sleek, scalable and future-ready technology.", icon: Code, gradient: "from-purple-100 to-purple-200" },
  { number: "002", title: "AI & Data Science", description: "Turn data into intelligent products and meaningful decisions.", icon: Database, gradient: "from-green-100 to-green-200" },
  { number: "003", title: "AI & Machine Learning", description: "Build intelligent systems that learn, adapt and scale.", icon: Bot, gradient: "from-red-100 to-red-200" },
  { number: "004", title: "Computer Science & Business Systems", description: "Combine engineering depth with modern business thinking.", icon: BriefcaseBusiness, gradient: "from-blue-100 to-blue-200" },
  { number: "005", title: "Information Technology", description: "Build enterprise-grade systems, platforms and infrastructure.", icon: Database, gradient: "from-amber-100 to-amber-200" },
  { number: "006", title: "Cyber Security", description: "Secure systems, protect digital assets and defend what matters.", icon: ShieldCheck, gradient: "from-cyan-100 to-cyan-200" },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <motion.article variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } } }} className={cn("relative flex h-[450px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-r p-8", service.gradient)}>
      <div className="relative z-10 flex flex-col items-start text-left"><span className="mb-8 font-mono text-sm text-foreground/50">( {service.number} )</span><Icon className="h-12 w-12 text-foreground" /></div>
      <div className="relative z-10"><h3 className="mb-2 text-lg font-semibold uppercase tracking-wider">{service.title}</h3><p className="text-sm text-foreground/70">{service.description}</p></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
    </motion.article>
  );
}

export function ServiceCarousel({ items = services }: { items?: Service[] }) {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [viewportRef, api] = useEmblaCarousel({ align: "start", loop: true });
  return (
    <div ref={sectionRef} className="relative mx-auto w-full max-w-6xl px-4">
      <div ref={viewportRef} className="overflow-visible">
        <motion.div className="-ml-4 flex" initial="hidden" animate={isInView ? "visible" : "hidden"} transition={{ staggerChildren: 0.1 }}>
          {items.map((service, index) => <div key={service.number} className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"><div className="p-1"><ServiceCard service={service} index={index} /></div></div>)}
        </motion.div>
      </div>
      <Button variant="outline" size="icon" className="absolute right-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border-0 bg-foreground/10 text-foreground hover:bg-foreground/20" onClick={() => api?.scrollNext()} aria-label="Next service"><ArrowRight className="h-4 w-4" /></Button>
    </div>
  );
}

export default function AnimatedServiceCardDemo() {
  return <section className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white p-8"><div className="mb-12 w-full max-w-6xl text-left"><h2 className="text-4xl font-bold tracking-tighter md:text-6xl">Programs.</h2></div><ServiceCarousel /></section>;
}
