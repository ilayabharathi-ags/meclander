"use client";
import { useEffect, useRef } from "react";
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
export function AiBootcamps(_props: {contactHref?:string; audience?:"admissions"|"employers"; secondaryHref?:string}) {
  const track = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const pauseUntil = useRef(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let period = 0, centerOffset = 0, frame = 0, previous = 0, visible = false;
    const measure = () => {
      const cards = el.querySelectorAll<HTMLElement>('article');
      const next = cards[bootcamps.length].offsetLeft - cards[0].offsetLeft;
      const progress = period ? ((el.scrollLeft + centerOffset) % period) / period : 0;
      centerOffset = (el.clientWidth - cards[0].getBoundingClientRect().width) / 2;
      period = next;
      el.scrollLeft = period + progress * period - centerOffset;
    };
    const wrap = () => {
      if (!period) return;
      if (el.scrollLeft < period * .5) el.scrollLeft += period;
      else if (el.scrollLeft > period * 1.5) el.scrollLeft -= period;
    };
    const tick = (now: number) => {
      const elapsed = Math.min(now - previous, 40);
      previous = now;
      if (visible && !document.hidden && !motion.matches && !interacting.current && now > pauseUntil.current) {
        el.scrollLeft += elapsed * .025;
        wrap();
      }
      frame = requestAnimationFrame(tick);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(el);
    el.addEventListener('scroll', wrap, {passive:true});
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); el.removeEventListener('scroll', wrap); };
  }, []);
  return <section className="mec-bootcamps" aria-labelledby="bootcamps-heading">
    <header className="mec-bootcamps-intro">
      <span className="mec-bootcamps-badge">Bootcamps / 08 workshops</span>
      <h2 id="bootcamps-heading">Build what's next <em className="home-heading-highlight">with AI.</em></h2>
      <p>MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
    </header>
    <div className="mec-bootcamps-collection" onMouseEnter={()=>{interacting.current=true}} onMouseLeave={()=>{interacting.current=false}} onFocusCapture={()=>{interacting.current=true}} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget)) interacting.current=false}}>
      <div className="mec-bootcamps-track" ref={track} tabIndex={0} role="region" aria-label="Bootcamp workshops" onTouchStart={()=>{interacting.current=true}} onTouchEnd={()=>{interacting.current=false;pauseUntil.current=performance.now()+2500}} onTouchCancel={()=>{interacting.current=false}} onWheel={()=>{pauseUntil.current=performance.now()+2500}}>
        {[...bootcamps,...bootcamps,...bootcamps].map((camp,index)=><article className={"mec-bootcamp-feature tone-"+index%4+(index%2 ? " is-reversed" : "")} key={index} aria-hidden={index < bootcamps.length || index >= bootcamps.length * 2}>
          <div className="mec-bootcamp-feature-copy"><h3>{camp.title}</h3><p>{camp.description}</p></div>
          <div className="mec-bootcamp-art">
            
            <div className="mec-bootcamp-toolbox"><span>Your toolkit</span><div>{camp.logos.map(logo=><span key={logo.name} title={logo.name}><img src={logo.src} alt="" loading="lazy"/><small>{logo.name}</small></span>)}</div></div>
            <div className="mec-bootcamp-mentor"><span className="mec-bootcamp-avatar" aria-hidden="true">{camp.name.split(' ').map(word=>word[0]).slice(0,2).join('')}</span><div><span>LEARN WITH</span><strong>{camp.name}</strong><p>{camp.role}</p></div></div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
