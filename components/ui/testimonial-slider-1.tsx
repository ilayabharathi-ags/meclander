"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Review = {
  id: string | number;
  name: string;
  affiliation: string;
  quote: string;
  imageSrc: string;
  thumbnailSrc: string;
};

interface TestimonialSliderProps {
  reviews: Review[];
  className?: string;
}

export function TestimonialSlider({ reviews, className }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const activeReview = reviews[currentIndex];

  const handleNext = () => {
    setDirection("right");
    setCurrentIndex((previous) => (previous + 1) % reviews.length);
  };
  const handlePrev = () => {
    setDirection("left");
    setCurrentIndex((previous) => (previous - 1 + reviews.length) % reviews.length);
  };
  const handleThumbnailClick = (index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(index);
  };

  const thumbnailReviews = reviews.filter((_, index) => index !== currentIndex).slice(0, 3);
  const imageVariants = {
    enter: (slideDirection: "left" | "right") => ({ y: slideDirection === "right" ? "100%" : "-100%", opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (slideDirection: "left" | "right") => ({ y: slideDirection === "right" ? "-100%" : "100%", opacity: 0 }),
  };
  const textVariants = {
    enter: (slideDirection: "left" | "right") => ({ x: slideDirection === "right" ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (slideDirection: "left" | "right") => ({ x: slideDirection === "right" ? -50 : 50, opacity: 0 }),
  };

  return (
    <section className={cn("relative min-h-screen w-full overflow-hidden bg-white p-8 text-foreground md:flex md:items-center md:p-12", className)}>
      <div className="grid h-full w-full grid-cols-1 gap-8 md:grid-cols-12">
        <div className="order-2 flex flex-col justify-between md:order-1 md:col-span-3">
          <div className="flex flex-row justify-between space-x-4 md:flex-col md:justify-start md:space-x-0 md:space-y-4">
            <span className="font-mono text-sm text-muted-foreground">
              {String(currentIndex + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
            </span>
            <h2 className="hidden text-sm font-medium uppercase tracking-widest [writing-mode:vertical-rl] md:block md:rotate-180">Reviews</h2>
          </div>
          <div className="mt-8 flex space-x-2 md:mt-0">
            {thumbnailReviews.map((review) => {
              const originalIndex = reviews.findIndex((item) => item.id === review.id);
              return (
                <button key={review.id} onClick={() => handleThumbnailClick(originalIndex)} className="h-20 w-16 overflow-hidden rounded-md opacity-70 transition-opacity duration-300 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:h-24 md:w-20" aria-label={`View review from ${review.name}`}>
                  <img src={review.thumbnailSrc} alt={review.name} className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative order-1 h-80 min-h-[400px] md:order-2 md:col-span-4 md:min-h-[500px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img key={currentIndex} src={activeReview.imageSrc} alt={activeReview.name} custom={direction} variants={imageVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }} className="absolute inset-0 h-full w-full rounded-lg object-cover" />
          </AnimatePresence>
        </div>

        <div className="order-3 flex flex-col justify-between md:col-span-5 md:pl-8">
          <div className="relative min-h-[200px] overflow-hidden pt-4 md:pt-24">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div key={currentIndex} custom={direction} variants={textVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
                <p className="text-sm font-medium text-muted-foreground">{activeReview.affiliation}</p>
                <h3 className="mt-1 text-xl font-semibold">{activeReview.name}</h3>
                <blockquote className="mt-6 text-2xl font-medium leading-snug md:text-3xl">“{activeReview.quote}”</blockquote>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center space-x-2 md:mt-0">
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-muted-foreground/50" onClick={handlePrev} aria-label="Previous review"><ArrowLeft className="h-5 w-5" /></Button>
            <Button variant="default" size="icon" className="h-12 w-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleNext} aria-label="Next review"><ArrowRight className="h-5 w-5" /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const reviews: Review[] = [
  { id: 1, name: "Ashley Right", affiliation: "Pinterest", quote: "Professionals in their craft! All products were super amazing with strong attention to details, comps and overall vibe.", imageSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=120&fit=crop&q=80" },
  { id: 2, name: "Jacob Jose", affiliation: "New York Times", quote: "Unlimited, instant access to hundreds of premium quality resources created by designers for designers.", imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=120&fit=crop&q=80" },
  { id: 3, name: "Elara Sands", affiliation: "Behance", quote: "The attention to detail is immaculate. Every component feels polished and ready for production.", imageSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=120&fit=crop&q=80" },
  { id: 4, name: "Marcus Cole", affiliation: "Dribbble", quote: "A true time-saver. I can focus on my core logic instead of pixel-pushing. Highly recommended.", imageSrc: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=120&fit=crop&q=80" },
  { id: 5, name: "Serena V.", affiliation: "Figma", quote: "This is the design system I've been waiting for. It's flexible, accessible, and beautiful.", imageSrc: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=120&fit=crop&q=80" },
  { id: 6, name: "Maya Thompson", affiliation: "Adobe", quote: "The components gave our team a polished foundation and helped us move from concept to launch remarkably quickly.", imageSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=120&fit=crop&q=80" },
  { id: 7, name: "Daniel Kim", affiliation: "Microsoft", quote: "Everything feels thoughtfully designed, easy to adapt, and dependable across every screen size we support.", imageSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop&q=80", thumbnailSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=120&fit=crop&q=80" },
];

export default function TestimonialSliderDemo() {
  return <TestimonialSlider reviews={reviews} />;
}
