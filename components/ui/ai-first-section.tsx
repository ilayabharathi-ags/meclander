import { sitePath } from '@/lib/site-path';
import { Anthropic, ClaudeAI, Figma, Github, GoogleCloud, GoogleGemini, Meta, Notion, OpenAI } from "@/components/ui/brand-logos";
import { Bot, FlaskConical, Laptop, Layers } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { TechSpriteIcon } from "@/components/ui/tech-sprite-icon";
import "./ai-first-section.css";

const makeSpriteLogo = (id: string, viewBox = "0 0 24 24") =>
  function SpriteLogo(props: { "aria-hidden": true; color?: string }) {
    return <TechSpriteIcon id={id} viewBox={viewBox} {...props} />;
  };

const SiHuggingfaceLogo = makeSpriteLogo("SiHuggingface");
const VscVscodeLogo = makeSpriteLogo("VscVscode", "0 0 16 16");
const SiVercelLogo = makeSpriteLogo("SiVercel");
const SiDockerLogo = makeSpriteLogo("SiDocker");
const FaAwsLogo = makeSpriteLogo("FaAws", "0 0 640 512");
const SiGooglecolabLogo = makeSpriteLogo("SiGooglecolab");
const SiFirebaseLogo = makeSpriteLogo("SiFirebase");
const SiLangchainLogo = makeSpriteLogo("SiLangchain");
const SiStackblitzLogo = makeSpriteLogo("SiStackblitz");

type ToolLogo = { name: string } & (
  | { src: string }
  | { Logo: (props: { "aria-hidden": true; color?: string }) => ReactNode; color?: string }
);

const homeFeatures: { index: number; Icon: typeof Laptop; tools: ToolLogo[] }[] = [
  { index: 0, Icon: Laptop, tools: [
    { name: "OpenAI", Logo: OpenAI },
    { name: "Claude", Logo: ClaudeAI },
    { name: "GitHub Copilot", src: sitePath('/images/campus-media/copilot.webp') },
    { name: "Gemini", Logo: GoogleGemini },
    { name: "Hugging Face", Logo: SiHuggingfaceLogo, color: "#805600" },
  ] },
  { index: 1, Icon: Layers, tools: [
    { name: "GitHub", Logo: Github },
    { name: "Visual Studio Code", Logo: VscVscodeLogo, color: "#007acc" },
    { name: "Figma", Logo: Figma },
    { name: "Notion", Logo: Notion },
    { name: "Vercel", Logo: SiVercelLogo },
  ] },
  { index: 3, Icon: FlaskConical, tools: [
    { name: "Docker", Logo: SiDockerLogo, color: "#086dd7" },
    { name: "AWS", Logo: FaAwsLogo, color: "#232f3e" },
    { name: "Google Cloud", Logo: GoogleCloud },
    { name: "Google Colab", Logo: SiGooglecolabLogo, color: "#a95a00" },
    { name: "Firebase", Logo: SiFirebaseLogo, color: "#ef9300" },
  ] },
  { index: 4, Icon: Bot, tools: [
    { name: "LangChain", Logo: SiLangchainLogo },
    { name: "Meta", Logo: Meta },
    { name: "StackBlitz", Logo: SiStackblitzLogo, color: "#7650ef" },
    { name: "Anthropic", Logo: Anthropic },
  ] },
];

const orbitTools = homeFeatures.flatMap(({ tools }) => tools);
const orbitRings = [orbitTools.slice(0, 5), orbitTools.slice(5, 11), orbitTools.slice(11)];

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
      <section className="ai-home-redesign mec-section" aria-labelledby="mec-ai-first-title">
        <div className="mec-container ai-home-container">
          <header>
            <p className="home-section-label">AI-powered learning</p>
            <h2 id="mec-ai-first-title">AI-First Approach.<br /><span>Product-First Execution.</span></h2>
            <p className="ai-home-intro">
              <span>Learn AI. Build with purpose.</span>{" "}
              <span>Turn your ideas into working products.</span>
            </p>
          </header>
          <div className="ai-home-features">
            <div className="ai-home-orbit" role="group" aria-label="AI and development tools">
              <span className="ai-home-orbit-hub" aria-hidden="true">AI</span>
              {orbitRings.map((ring, ringIndex) => (
                <ul
                  key={ringIndex}
                  className="ai-home-orbit-ring"
                  style={{
                    "--ring-index": ringIndex,
                    "--orbit-duration": `${30 + ringIndex * 11}s`,
                  } as CSSProperties}
                >
                  {ring.map((tool, index) => (
                    <li key={tool.name} style={{
                      "--orbit-angle": `${index * 360 / ring.length + ringIndex * 28}deg`,
                    } as CSSProperties}>
                      <span className="ai-home-orbit-logo" role="img" aria-label={tool.name} title={tool.name}>
                        {"src" in tool ? (
                          <img src={tool.src} alt="" width={48} height={48} loading="lazy" />
                        ) : (
                          <tool.Logo aria-hidden color={tool.color} />
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            {[homeFeatures.slice(0, 2), homeFeatures.slice(2)].map((row, rowIndex) => (
              <div className="ai-home-feature-row" key={rowIndex}>
                {row.map(({ index, Icon }) => {
                  const { icon, title, description } = features[index];
                  return (
                    <article key={icon}>
                      <div className="ai-home-feature-copy">
                        <Icon className="ai-home-feature-icon" aria-hidden="true" />
                        <h3 className="type-h4">{title.join(" ")}</h3>
                        <p>{description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section data-theme={theme} className="ai-first-section w-full bg-white px-[var(--mec-page-gutter)] py-24" aria-labelledby="mec-ai-first-title">
      <div className="w-full overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#8176db_40%,#000_100%)] p-6 text-white md:p-10 lg:p-[3.75rem]">
        <header>
          <p className="mb-3 text-white/90">#aistartup #aicurriculum #newage</p>
          <h2 id="mec-ai-first-title" className="">
            AI-First Approach.<br /><span className="ai-first-highlight">Product-First Execution.</span>
          </h2>
        </header>
        <div className="my-10 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 lg:my-12">
          {features.map(({ icon, title, description }) => (
            <article key={icon} className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-[0_0.25rem_1.25rem_rgba(0,0,0,0.07)] backdrop-blur-[0.75rem]">
              <img src={`https://www.madrascollege.ac.in/bucket/${icon}`} alt="" width={28} height={28} loading="lazy" className="mb-6 size-7 object-contain" />
              <h3 className="mb-3">{title[0]}<br />{title[1]}</h3>
              <p className="text-white/80">{description}</p>
            </article>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <img src="https://www.madrascollege.ac.in/bucket/short-logo.png" alt="" width={25} height={36} loading="lazy" className="h-9 w-auto shrink-0 object-contain" />
          <p className="text-white/70">Not your Typical Engineering College<br />Madras Engineering College</p>
        </div>
      </div>
    </section>
  );
}
