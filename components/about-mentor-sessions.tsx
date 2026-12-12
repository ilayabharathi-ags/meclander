import Image from "next/image";
import "./about-mentor-sessions.css";

const sessions = [
  { title: "Building an idea from zero to one", description: "Explore a problem, validate an idea and turn your first prototype into something people can use.", category: "Entrepreneurship & innovation", highlight: "zero to one", image: "f4/f43137dada970ee6a29a0497d1f699d54b92e5381350eaa66dc827e3ffb11645.jpg" },
  { title: "Building with AI", description: "Move from prompts to practical tools. Explore how AI can support the products you create.", category: "AI & emerging technology", highlight: "AI", image: "d5/d549c11c16ad2335895c39339d1a4307b648b24a6baae68662246cf9bd37ac13.jpg" },
  { title: "Thinking like a product builder", description: "Connect user needs, design decisions and engineering to shape a useful product.", category: "Product & design", highlight: "product builder", image: "e0/e058437411e954b747056a494f26349751828f12c2137a883e5aebbd1fcf5eef.jpg" },
  { title: "From code to a working product", description: "Break down real engineering challenges, test your decisions and learn through iteration.", category: "Engineering & execution", highlight: "working product", image: "45/45ba21cbafae178989cd3652799f42123a80e0ac44065ac00cbb265ea948bc41.jpg" },
  { title: "Making your work stand out", description: "Tell the story behind your projects and build a portfolio that shows how you think.", category: "Portfolio & career readiness", highlight: "stand out", image: "3b/3b6a929c98b85177bcc2eb4606a71b7487011128756dbf0adda24e803ca70ed7.jpg" },
];

export default function AboutMentorSessions({ flushBottom = false }: { flushBottom?: boolean }) {
  return (
    <section id="mentor-sessions" aria-labelledby="mentor-sessions-heading" data-flush-bottom={flushBottom || undefined} className={`relative isolate overflow-hidden bg-card px-[var(--mec-page-gutter)] text-foreground ${flushBottom ? "pt-20 md:pt-28" : "py-20 md:py-28"}`}>
      <header className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
        <p className="home-section-label">Technology verticals</p><h2 id="mentor-sessions-heading" className="mentor-home-heading">Technology Vertical<br /><em className="mentor-home-highlight">learning.</em></h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">A fresh perspective on what you build. Explore ideas, get feedback and connect classroom learning with practical challenges.</p>
      </header>
      <div className="mx-auto grid max-w-[1600px] gap-5 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2">
        {sessions.map((session, index) => (
          <article key={session.title} className={`mentor-session-card relative isolate overflow-hidden rounded-2xl border border-border bg-card ${index === 0 ? "min-h-[460px] md:col-span-2 xl:col-span-1 xl:row-span-2" : "min-h-[300px]"}`}>
            <div className={`relative z-10 flex h-full flex-col p-7 lg:p-8 ${index === 0 ? "w-[75%] pb-12" : "w-[67%]"}`}>
              <h3 className="">{session.title.slice(0, -session.highlight.length)}<span className="mentor-home-highlight">{session.highlight}</span></h3>
              <p className="mt-5 text-muted-foreground">{session.description}</p>
              <div className={`mt-auto ${index === 0 ? "pt-24" : "pt-7"}`}><span className="mentor-session-category">{session.category}</span></div>
            </div>
            <div className={`absolute inset-y-0 right-0 -z-10 ${index === 0 ? "top-[30%] w-[70%]" : "w-[45%]"}`}>
              <Image unoptimized src={`https://cdn.21st.dev/assets/mirror/${session.image}`} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 768px) 35vw, 50vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-card via-card/35 to-transparent" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
