import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import "./about-mentor-sessions.css";

const sessions = [
  { title: "Building an idea from zero to one", description: "Explore a problem, validate an idea and turn your first prototype into something people can use.", category: "Entrepreneurship & innovation", highlight: "zero to one", image: "mentor-1.webp" },
  { title: "Building with AI", description: "Move from prompts to practical tools. Explore how AI can support the products you create.", category: "AI & emerging technology", highlight: "AI", image: "mentor-2.webp" },
  { title: "Thinking like a product builder", description: "Connect user needs, design decisions and engineering to shape a useful product.", category: "Product & design", highlight: "product builder", image: "mentor-3.webp" },
  { title: "From code to a working product", description: "Break down real engineering challenges, test your decisions and learn through iteration.", category: "Engineering & execution", highlight: "working product", image: "mentor-4.webp" },
  { title: "Making your work stand out", description: "Tell the story behind your projects and build a portfolio that shows how you think.", category: "Portfolio & career readiness", highlight: "stand out", image: "mentor-5.webp" },
];

export default function AboutMentorSessions() {
  return (
    <section id="mentor-sessions" aria-labelledby="mentor-sessions-heading" className="relative isolate overflow-hidden bg-card px-[var(--mec-page-gutter)] py-[var(--section-padding)] text-foreground">
      <header className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
        <p className="home-section-label">Technology verticals</p><h2 id="mentor-sessions-heading" className="mentor-home-heading">Technology Vertical<br /><em className="mentor-home-highlight">learning.</em></h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">A fresh perspective on what you build. Explore ideas, get feedback and connect classroom learning with practical challenges.</p>
      </header>
      <div className="mx-auto grid max-w-[100rem] gap-5 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2">
        {sessions.map((session, index) => (
          <article key={session.title} className={`mentor-session-card relative isolate overflow-hidden rounded-2xl border border-border bg-card ${index === 0 ? "min-h-[28.75rem] md:col-span-2 xl:col-span-1 xl:row-span-2" : "min-h-[18.75rem]"}`}>
            <div className={`relative z-10 flex h-full flex-col p-7 lg:p-8 ${index === 0 ? "w-[75%] pb-12" : "w-[67%]"}`}>
              <h3 className="">{session.title.slice(0, -session.highlight.length)}<span className="mentor-home-highlight">{session.highlight}</span></h3>
              <p className="mt-5 text-muted-foreground">{session.description}</p>
              <div className={`mt-auto ${index === 0 ? "pt-24" : "pt-7"}`}><span className="mentor-session-category">{session.category}</span></div>
            </div>
            <div className={`mentor-session-media absolute inset-y-0 right-0 -z-10 ${index === 0 ? "top-[30%] w-[70%]" : "w-[45%]"}`}>
              <Image unoptimized src={sitePath(`/images/mentor-sessions/${session.image}`)} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 768px) 35vw, 50vw" className="mentor-session-photo object-cover object-top" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
