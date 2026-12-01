import Image from 'next/image';
import './startup-sprint.css';

const tracks = [
  {
    "title": "Web & UI Development Essentials",
    "description": "Discover the building blocks of great web design and front-end engineering.",
    "groups": [
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/bootstrap.png",
          "name": "Bootstrap"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/css.png",
          "name": "CSS"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/html5.png",
          "name": "HTML"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/js-ES6.png",
          "name": "Java Script"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/react.png",
          "name": "React"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/21st-dev.png",
          "name": "21st Dev"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/vo.png",
          "name": "VO"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/reactbits.png",
          "name": "React Bits"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/nextjs.png",
          "name": "Next JS"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/frammer.png",
          "name": "Frammer"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/builder-io.png",
          "name": "Builder IO"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/bass44.png",
          "name": "Base 44"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/bolt-new.png",
          "name": "Bolt New"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/web-ui-dev/stitch.png",
          "name": "Stitch"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/figma.png",
          "name": "Figma"
        }
      ]
    ]
  },
  {
    "title": "Backend Building Blocks",
    "description": "Go behind the scenes! Build competency in core backend, architecture & data handling.",
    "groups": [
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/aws.png",
          "name": "AWS"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/express.js.png",
          "name": "Express.js"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/jode-js.png",
          "name": "Node.js"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/JWT.png",
          "name": "JWT"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/MongoDB.png",
          "name": "MongoDB"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/claude.png",
          "name": "Claude"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/emergent.png",
          "name": "Emergent"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/antigravity.png",
          "name": "Antigravity"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/cursor.png",
          "name": "Cursor"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/kiro.png",
          "name": "Kiro"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/mongodb.png",
          "name": "MongoDB"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/supabase.png",
          "name": "Supabase"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/postgreesql.png",
          "name": "PostgresSQL"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/backend-build-block/firebase.png",
          "name": "Firebase"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/replit-1.png",
          "name": "Replit"
        }
      ]
    ]
  },
  {
    "title": "Native App Building Boot-Up",
    "description": "Master the skills to design smart, build fast, and launch powerful modern apps.",
    "groups": [
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/firebass.png",
          "name": "Firebase"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/flutter.png",
          "name": "Flutter"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/android.png",
          "name": "Android"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/ios.png",
          "name": "iOS"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/reactnativeexpo.png",
          "name": "React Native Expo"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/reactnativecli.png",
          "name": "React Native CLI"
        }
      ]
    ]
  },
  {
    "title": "Master Deep Tech + Ideate & Validate",
    "description": "Build strong foundations, specialize deeply, work on real products, and experience the full lifecycle - design, develop, and deploy an MVP using real\u2011world standards and workflows.",
    "groups": [
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/balsamiq.png",
          "name": "Balsamiq"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/ideo.png",
          "name": "IDEO"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/jira.png",
          "name": "Jira"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/lucidchart.png",
          "name": "Lucidchart"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/miro.png",
          "name": "Miro"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/notion.png",
          "name": "Notion"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/master-deep-tech/claude.png",
          "name": "Claude AI"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/leancanvasmodule.png",
          "name": "Lean Canvas Module"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/ideabrowser.png",
          "name": "Idea Browser"
        }
      ]
    ]
  },
  {
    "title": "Build. Optimize. Scale.",
    "description": "Build your product - make it faster, smoother, and ready to scale by fixing bottlenecks, optimizing every layer, enhancing performance, eliminating slowdowns, and scaling with confidence.",
    "groups": [
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/figma.png",
          "name": "Figma"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/github.png",
          "name": "GitHub"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/hotjar.png",
          "name": "Hotjar"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/hubspot.png",
          "name": "HubSpot"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/mixpanel.png",
          "name": "Mixpanel"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/replict.png",
          "name": "Replict"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/zapier.png",
          "name": "Zapier"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/dokploy.png",
          "name": "Dokploy"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/claudecode.png",
          "name": "Claude Code"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/aws.png",
          "name": "AWS"
        }
      ],
      [
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/gcp.png",
          "name": "GCP"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/azure.png",
          "name": "Azure"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/redis.png",
          "name": "Redis"
        },
        {
          "src": "https://www.madrascollege.ac.in/bucket/bos/skillssh.png",
          "name": "Skills.sh"
        }
      ]
    ]
  }
];

function TrackCard({ track }: { track: typeof tracks[number] }) {
 return <article className="sprint-card">
   <h3>{track.title}</h3><p>{track.description}</p>
   <div className="sprint-logos" style={{ '--group-count': track.groups.length } as React.CSSProperties}>
    {track.groups.map((group, index) => <div className="sprint-logo-group" key={index} style={{ animationDelay: `${index * 4}s` }}>
      {group.map(logo => <Image key={logo.src} src={logo.src} alt={logo.name} title={logo.name} width={34} height={34} unoptimized />)}
    </div>)}
   </div>
 </article>;
}

export default function StartupSprint() {
 return <section className="startup-sprint" id="hustlex-sprint" aria-labelledby="sprint-heading">
  <header><p className="sprint-kicker"><span aria-hidden="true">●</span> HustleX Sprint</p>
   <h2 id="sprint-heading">Anna University Roots. AI-Native Thinking.</h2>
   <p>From strong foundations to AI-driven execution, fueling next-gen thinking. Build and scale what’s next with future-ready tech.</p>
  </header>
  <div className="sprint-foundations">{tracks.slice(0,3).map(track => <TrackCard key={track.title} track={track} />)}</div>
  <svg className="sprint-connectors" viewBox="0 0 100 260" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="sprint-gradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#d1daa9"/><stop offset="100%" stopColor="#a3d524"/></linearGradient></defs>
   <path d="M16.6 0 C16.6 90 44 150 50 205 M83.3 0 C83.3 90 56 150 50 205 M50 0 V260" fill="none" stroke="url(#sprint-gradient)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
  </svg>
  <div className="sprint-stages">
   {tracks.slice(3).map(track => <div className="sprint-stage" key={track.title}><TrackCard track={track} /><div className="sprint-spine" aria-hidden="true" /></div>)}
   <article className="sprint-finale"><h3>Startup or AI Product Internship++</h3><p>Don’t just watch — work on real-world tasks, real deadlines and real growth. Intern like a builder, not a spectator.</p></article>
  </div>
 </section>;
}
