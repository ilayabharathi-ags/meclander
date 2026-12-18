"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { ExpandingCards } from "@/components/ui/expanding-cards";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import { sitePath } from "@/lib/site-path";
import "./ai-bootcamps.css";
const bootcamps = [
  {
    "title": "Brain Hack",
    "description": "Turn raw ideas into sharp AI-powered concepts, validate quickly, and discover what truly works in the real-world. Use AI tools, rapid experimentation, and real feedback to sharpen every concept.",
    "name": "Ilaya Bharathi",
    "role": "Senior Principal Consultant · Ex-Oracle",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/gpt.png",
        "name": "ChatGPT"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/notion.png",
        "name": "Notion"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/miro.png",
        "name": "Miro"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/whimsical.png",
        "name": "Whimsical"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/preplixcity-1.png",
        "name": "Perplexity"
      }
    ]
  },
  {
    "title": "BuildOps Blueprint",
    "description": "Break ideas into clear execution steps, align team and AI workflows, and move from plan to action without chaos. Transform strategy into practical sprints, coordinated teams, and measurable outcomes.",
    "name": "Sivagaminathan",
    "role": "Vice President · Ex-Wells Fargo",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/clickup.png",
        "name": "ClickUp"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/jira-1.png",
        "name": "Jira"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/notion.png",
        "name": "Notion"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/product-board.png",
        "name": "Product Board"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/tome.png",
        "name": "Tome"
      }
    ]
  },
  {
    "title": "UI/UX Engineering",
    "description": "Craft smooth, engaging user experiences that feel intuitive, combining design thinking with AI-powered creativity. Turn ideas into elegant interfaces that users instantly understand and enjoy using.",
    "name": "Ankit",
    "role": "Head Of Technologies · Voiro",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/figma-1.png",
        "name": "Figma"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/framer-1.png",
        "name": "Framer"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/uizard.png",
        "name": "Uizard"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/galileo-1.png",
        "name": "Galileo AI"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/adobe-firefly.png",
        "name": "Adobe Firefly"
      }
    ]
  },
  {
    "title": "Code to Scale AI Engine",
    "description": "Build fast using AI-assisted coding, create scalable systems, and ship products ready for real growth from day one. Use AI copilots, cloud infrastructure, and modern tools to accelerate development.",
    "name": "Sujan Saitaj",
    "role": "Founder · Welocalhost",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/claude-1.png",
        "name": "Claude"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/github-1.png",
        "name": "GitHub"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/cursor-1.png",
        "name": "Cursor"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/replit-1.png",
        "name": "Replit"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/vercel-1.png",
        "name": "Vercel"
      }
    ]
  },
  {
    "title": "Zero-Bug System",
    "description": "Test deeply, catch edge cases early, and ensure your product runs clean, stable, and reliable before users ever see it. Build confidence in every release with structured testing and continuous validation.",
    "name": "Sachin",
    "role": "Lead Software Engineer Devops · Freshworks",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/testim.png",
        "name": "Testim"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/selenium.png",
        "name": "Selenium"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/postman.png",
        "name": "Postman"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/sentry.png",
        "name": "Sentry"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/qa-wolf.png",
        "name": "QA Wolf"
      }
    ]
  },
  {
    "title": "Cyber-Defence Framework",
    "description": "Secure your product with strong systems, protect user data, and build trust with AI-driven and modern security layers. Protect applications, APIs, and infrastructure from evolving cyber threats.",
    "name": "Satyavathi Divadari",
    "role": "Founder · Cybe Global",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/cloudfare.png",
        "name": "Cloudflare"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/synk.png",
        "name": "Snyk"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/burp-suite.png",
        "name": "Burp Suite"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/autho.png",
        "name": "Autho"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/okta.png",
        "name": "Okta"
      }
    ]
  },
  {
    "title": "Growth Engine",
    "description": "Use data, insights, and AI to optimize performance, improve user experience, and continuously scale smarter over time. Track key metrics, run experiments, and unlock sustainable product growth.",
    "name": "Maniarasan",
    "role": "Associate Manager · Zuper",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/google-analytics.png",
        "name": "Google Analytics"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/mixpanel-1.png",
        "name": "Mixpanel"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/hotjar-1.png",
        "name": "Hotjar"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/optimizely.png",
        "name": "Optimizely"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/amplitude.png",
        "name": "Amplitude"
      }
    ]
  },
  {
    "title": "Traction & Commercialization",
    "description": "Drive user adoption, validate market fit, and turn your product into a revenue-generating, scalable business. Build traction through real users, feedback loops, and smart distribution channels.",
    "name": "Srikanth",
    "role": "Senior Software Engineer · Ex-Agilesys",
    "logos": [
      {
        "src": "https://www.madrascollege.ac.in/bucket/stripe.png",
        "name": "Stripe"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/razorpay-1.png",
        "name": "Razorpay"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/hubspot-1.png",
        "name": "HubSpot"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/zohocrm.png",
        "name": "Zoho CRM"
      },
      {
        "src": "https://www.madrascollege.ac.in/bucket/mailchimp.png",
        "name": "Mailchimp"
      }
    ]
  }
];
const workshopOrder = [5, 6, 7, 0, 1, 2, 3, 4];

const featuredWorkshops = [
  { camp: bootcamps[0], image: '/images/learning-journey/year-1.jpg' },
  { camp: bootcamps[2], image: '/images/learning-journey/year-2.jpg' },
  { camp: bootcamps[1], image: '/images/learning-journey/year-3.jpg' },
  { camp: bootcamps[3], image: '/images/learning-journey/year-4.jpg' },
  { camp: bootcamps[4], image: '/images/mec-campus-building.jpg' },
];

export function AiBootcampGrid() {
  return (
    <section className="mec-bootcamp-grid" aria-labelledby="accelerator-bootcamps-heading">
      <header className="mec-bootcamp-grid__intro">
        <h2 id="accelerator-bootcamps-heading">AI Accelerator <span>Bootcamps</span></h2>
        <p>Work with industry mentors to validate ideas, design interfaces, plan development and build software with AI.</p>
      </header>

      <BentoGrid>
        {featuredWorkshops.map(({ camp, image }, index) => (
          <BentoCard key={camp.title} image={sitePath(image)} wide={index < 2}>
            <div className="mec-bootcamp-grid__body">
              <h3>{camp.title}</h3>
              <p>{camp.description}</p>
              <ul className="mec-bootcamp-grid__logos" aria-label="Workshop tools">
                {camp.logos.map(({ name, src }) => (
                  <li key={name}><img src={src} alt={name} title={name} width={28} height={28} loading="lazy" /></li>
                ))}
              </ul>
            </div>
            <div className="mec-bootcamp-grid__mentor">
              <strong>{camp.name}</strong>
              <span>{camp.role}</span>
            </div>
          </BentoCard>
        ))}
      </BentoGrid>
    </section>
  );
}

export function AiBootcamps(_props: { contactHref?: string; audience?: "admissions" | "employers"; secondaryHref?: string }) {
  const [showAll, setShowAll] = useState(false);
  const collectionId = useId();

  return (
    <section className="mec-bootcamps" aria-labelledby="bootcamps-heading">
      <header className="mec-bootcamps-intro">
        <span className="mec-bootcamps-badge">Bootcamps / {String(bootcamps.length).padStart(2, "0")} workshops</span>
        <h2 id="bootcamps-heading">Build what&apos;s next<br /><em className="home-heading-highlight">with AI.</em></h2>
        <p>MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
        <button className="mec-bootcamps-toggle" type="button" aria-expanded={showAll} aria-controls={collectionId} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show fewer workshops" : "Explore all workshops"} <ArrowUpRight aria-hidden="true" />
        </button>
      </header>
      <div className="mec-bootcamps-collection" id={collectionId}>
        <ExpandingCards items={(showAll ? workshopOrder : workshopOrder.slice(0, 5)).map((index) => {
          const camp = bootcamps[index];
          return {
            id: camp.title,
            title: camp.title,
            description: camp.description,
            imgSrc: sitePath(`/images/learning-journey/year-${index % 4 + 1}.jpg`),
            content: (
              <span className="mec-bootcamp-more">
                <span>Learn with <b>{camp.name}</b> · {camp.role}</span>
                <span className="mec-bootcamp-logos" aria-label="Toolkit" role="group">
                  {camp.logos.map(({ name, src }) => <img key={name} src={src} alt={name} title={name} width={36} height={36} loading="lazy" />)}
                </span>
              </span>
            ),
          };
        })} />
      </div>
    </section>
  );
}
