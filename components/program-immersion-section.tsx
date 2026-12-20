import ImmersionFlowShowcase, {
  type ImmersionFlowCard,
} from '@/components/immersion-flow-showcase';
import type { Program } from '@/lib/programs';

export default function ProgramImmersionSection({ program }: { program: Program }) {
  const cards: ImmersionFlowCard[] = [
    {
      id: 'immersion',
      themeClass: 'mec-immersion-section--white',
      ariaLabel: `01 — Immersion Philosophy for ${program.degree} ${program.title}`,
      number: '01',
      heading: 'IMMERSION',
      headlineLine1: 'Learn Without Walls',
      headlineLine2Prefix: 'Through',
      headlineEmphasis: 'Active Studios.',
      photoSrc: '/hero-poster.webp',
      photoAlt: 'Students collaborating inside Madras Engineering College build studio',
      photoPosition: 'center 62%',
      photoKicker: 'FIRST SEMESTER ONWARD',
      photoHeadline: '200+ Studio Sprint Hours',
      midColumns: [
        {
          eyebrow: 'EVERY FRIDAY',
          title: 'Peer Code Critiques',
          copy: 'Structured pull-request reviews focused on system reliability, code clarity, and live prototype demos every week.',
        },
        {
          eyebrow: 'WEEKLY SPRINTS',
          title: 'Continuous Code Shipping',
          copy: 'Students work in cross-semester squads, shipping weekly production prototypes reviewed directly by mentors and engineering leads.',
        },
      ],
      ledgerFooterLabel: 'CORE WORKFLOW',
      ledgerFooterValue: 'Python · TypeScript · React · Git · Linux · AI Co-Pilots',
      statA: {
        label: 'APPLIED STUDIO HOURS',
        sublabel: 'Hands-on sprint studio hours per cohort.',
        value: '200+ hrs',
      },
      openStats: [
        { value: '130+', label: 'Teams' },
        { value: '42', label: 'Live MVPs' },
        { value: '18', label: 'Hackathons' },
        { value: '100%', label: 'Demoed' },
      ],
    },
    {
      id: 'sprints',
      themeClass: 'mec-immersion-section--black',
      ariaLabel: '02 — Studio Immersion',
      number: '02',
      heading: 'STUDIO SPRINTS',
      headlineLine1: 'Turn Core Ideas Into',
      headlineLine2Prefix: 'Real',
      headlineEmphasis: 'Working Software.',
      photoSrc: '/images/learning-journey/year-2.jpg',
      photoAlt: 'Student engineer testing a software prototype on campus',
      photoPosition: 'center 25%',
      photoKicker: 'MENTOR-GUIDED CLINICS',
      photoHeadline: 'Build a Real Product in College',
      midColumns: [
        {
          eyebrow: 'PARTNER BRIEFS',
          title: 'Problem Discovery Briefs',
          copy: 'Teams dissect authentic engineering bottlenecks and validate schemas before writing full-stack production services.',
        },
        {
          eyebrow: 'DEMO REVIEWS',
          title: 'Mentor Demo Audits',
          copy: 'Senior engineering practitioners benchmark latency, test coverage, and live usability leading into Demo Day.',
        },
      ],
      ledgerFooterLabel: 'DELIVERY STACK',
      ledgerFooterValue: 'Next.js · FastAPI · PostgreSQL · Supabase · Playwright · Vercel',
      statA: {
        label: 'INDUSTRY BRIEFS',
        sublabel: 'Real problem briefs scoped with engineering teams.',
        value: '64+ Builds',
      },
      openStats: [
        { value: '03', label: 'Sprint Stages' },
        { value: '6 Wks', label: 'Sprint Cycle' },
        { value: '24', label: 'Industry Mentors' },
        { value: '100%', label: 'Verified Deploys' },
      ],
    },
    {
      id: 'how-it-works',
      themeClass: 'mec-immersion-section--white',
      ariaLabel: '03 — How Immersion Works',
      number: '03',
      heading: 'HOW IMMERSION WORKS',
      headlineLine1: 'Show Up, Build',
      headlineLine2Prefix: 'And Ship',
      headlineEmphasis: 'Every Semester.',
      photoSrc: '/images/learning-journey/year-3.jpg',
      photoAlt: 'Engineering undergraduate walking on campus with laptop',
      photoPosition: 'center 20%',
      photoKicker: 'SHADOW · PROTOTYPE · LAUNCH',
      photoHeadline: '12 Months of Residency Practice',
      midColumns: [
        {
          eyebrow: 'YEAR 01 — 02',
          title: 'Foundations & Tooling Fluency',
          copy: 'Early semesters pair systems labs with disciplined pull-request critiques so clean engineering habits form immediately.',
        },
        {
          eyebrow: 'YEAR 03 — 04',
          title: 'Systems Labs & Residencies',
          copy: 'Upper-year engineers build distributed storage, containerized clusters, and production capstones with industry partners.',
        },
      ],
      ledgerFooterLabel: 'SYSTEMS TOOLING',
      ledgerFooterValue: 'Docker · Redis · Cloudflare · CI/CD · Model Inference · Linux',
      statA: {
        label: 'SHIPPING VELOCITY',
        sublabel: 'Cumulative shipped milestones across terms.',
        value: '8 Semesters',
      },
      openStats: [
        { value: '50+', label: 'Peer Mentors' },
        { value: '32', label: 'Core Labs' },
        { value: '12 mo', label: 'Residency' },
        { value: '100%', label: 'Audited Code' },
      ],
    },
    {
      id: 'ecosystem',
      themeClass: 'mec-immersion-section--black',
      ariaLabel: '04 — Immersion Impact',
      number: '04',
      heading: 'THE ECOSYSTEM',
      headlineLine1: 'Built For The Future',
      headlineLine2Prefix: 'Of Engineering &',
      headlineEmphasis: 'Startups.',
      photoSrc: '/images/mec-campus-building.jpg',
      photoAlt: 'Madras Engineering College architectural campus building',
      photoPosition: 'center center',
      photoKicker: 'MEC INNOVATION CAMPUS',
      photoHeadline: '100% Portfolio-Backed Graduates',
      midColumns: [
        {
          eyebrow: 'SHIPPED PROOF',
          title: 'Production Systems Repos',
          copy: 'Graduates enter engineering interviews backed by live deployments, benchmarked repositories, and documented postmortems.',
        },
        {
          eyebrow: 'VENTURE & CAREERS',
          title: 'Incubator & Placement Loops',
          copy: 'Dedicated venture studios support early customer discovery alongside hiring loops anchored on verified builds.',
        },
      ],
      ledgerFooterLabel: 'CLOUD & AI INFRA',
      ledgerFooterValue: 'Kubernetes · AWS · Terraform · Grafana · PyTorch · Vector Stores',
      statA: {
        label: 'ECOSYSTEM STACKS',
        sublabel: 'Cloud, systems & venture engineering tools.',
        value: '20+ Tools',
      },
      openStats: [
        { value: '100%', label: 'Applied' },
        { value: 'K8s', label: 'Orchestration' },
        { value: '3', label: 'Pathways' },
        { value: '100%', label: 'Verified Repos' },
      ],
    },
  ];

  return <ImmersionFlowShowcase cards={cards} ariaLabel="Program immersion journey" />;
}
