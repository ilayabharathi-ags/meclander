import "./ai-first-section.css";
import { CalendarClock, BrainCircuit, Code2, Monitor, Bot, Zap } from "lucide-react";
const featureIcons = [CalendarClock, BrainCircuit, Code2, Monitor, Bot, Zap];

const features = [
  { icon: "ai-learning.png", title: ["200+ Hours", "AI Learning."], description: "Learn AI & build without limits." },
  { icon: "ai-tools.png", title: ["Master 50+", "AI Tools."], description: "Build what matters. Think like a pro." },
  { icon: "code.png", title: ["Think & Code", "With AI"], description: "Code with clarity. Build elegantly. Scale with AI." },
  { icon: "incubators.png", title: ["AI Labs.", "Incubators."], description: "Ideate, innovate, build MVP and launch." },
  { icon: "agentic-ai.png", title: ["Build", "Agentic AI."], description: "Design & Develop AI that does things." },
  { icon: "ai-speed.png", title: ["AI Speed.", "Zero Limits."], description: "Build in minutes. Scale in hours." },
];

export default function AiFirstSection({ theme = "default" }: { theme?: "default" | "startup" | "home" }) {
  if (theme === "home") {
    return (
      <section className="ai-home-redesign" aria-labelledby="mec-ai-first-title">
        <header>
          <div><p className="home-section-label">AI-powered learning</p><h2 id="mec-ai-first-title">AI-First Approach.<br /><span>Product-First Execution.</span></h2></div>
          <p>Learn AI. Build with purpose.<br />Turn your ideas into working products.</p>
        </header>
        <div className="ai-home-features">
          {features.map(({ icon, title, description }, index) => {
            const Icon = featureIcons[index];
            return (
              <article key={icon}>
                <div className="ai-home-feature-top"><Icon size={26} aria-hidden="true" /><span>{String(index + 1).padStart(2, "0")}</span></div>
                <h3>{title.join(" ")}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </section>
    );
  }
  return (
    <section data-theme={theme} className="ai-first-section w-full bg-white px-[var(--mec-page-gutter)] py-24" aria-labelledby="mec-ai-first-title">
      <div className="w-full overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#8176db_40%,#000_100%)] p-6 text-white md:p-10 lg:p-[60px]">
        <header>
          <p className="mb-3 text-sm font-medium text-white/90">#aistartup #aicurriculum #newage</p>
          <h2 id="mec-ai-first-title" className="text-[clamp(28px,3.2vw,48px)] font-semibold leading-[1.2] tracking-[-0.02em]">
            AI-First Approach.<br /><span className="ai-first-highlight">Product-First Execution.</span>
          </h2>
        </header>
        <div className="my-10 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 lg:my-12">
          {features.map(({ icon, title, description }) => (
            <article key={icon} className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.07)] backdrop-blur-[12px]">
              <img src={`https://www.madrascollege.ac.in/bucket/${icon}`} alt="" width={28} height={28} loading="lazy" className="mb-6 size-7 object-contain" />
              <h3 className="mb-3 text-lg font-semibold leading-[1.2]">{title[0]}<br />{title[1]}</h3>
              <p className="text-sm leading-[1.4] text-white/80">{description}</p>
            </article>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <img src="https://www.madrascollege.ac.in/bucket/short-logo.png" alt="" width={25} height={36} loading="lazy" className="h-9 w-auto shrink-0 object-contain" />
          <p className="text-base leading-[1.3] text-white/70">Not your Typical Engineering College<br />Madras Engineering College</p>
        </div>
      </div>
    </section>
  );
}
