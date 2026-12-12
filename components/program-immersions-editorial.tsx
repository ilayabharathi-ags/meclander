import ParallaxScrollFeatureSection, {
  type ParallaxFeatureItem,
} from '@/components/ui/parallax-scroll-feature-section';
import { sitePath } from '@/lib/site-path';

const IMMERSION_PARALLAX_ITEMS: ParallaxFeatureItem[] = [
  {
    id: 'industry',
    index: '01',
    shortLabel: 'Industry',
    titleLead: 'Industry',
    titleEmphasis: 'Immersion.',
    description:
      'Step inside active technology companies, shadow engineering teams, and experience real production workflows first-hand.',
    statementEyebrow: 'THE EXPERIENCE',
    statementLines: ['Real Companies.', 'Real Engineering.', 'Every Semester.'],
    statementSummary:
      'Company visits, team shadowing and hands-on exposure to real product and engineering workflows.',
    imageUrl: sitePath('/hero-poster.webp'),
    imageAlt: 'Engineering cohorts inside Madras Engineering College build studio',
    imagePosition: '50% 68%',
    cropCeiling: true,
    imageCaption: 'BUILD STUDIO & PARTNER VISITS · CHENNAI',
    imageMetric: '50+ ENGINEERING TEAMS',
    pillars: [
      {
        code: '01.A',
        title: 'Live Engineering Teams',
        copy: 'Observe real sprints, release pipelines, and codebases in action.',
      },
      {
        code: '01.B',
        title: 'Practitioner Dialogues',
        copy: 'Learn directly from staff engineers and product leads.',
      },
      {
        code: '01.C',
        title: 'Workplace Readiness',
        copy: 'Build fluency with production delivery standards early.',
      },
    ],
    ctaLabel: 'Explore Industry Visits',
    ctaHref: sitePath('/placements'),
  },
  {
    id: 'startup',
    index: '02',
    shortLabel: 'Startup',
    titleLead: 'Startup',
    titleEmphasis: 'Immersion.',
    description:
      'Interact with founders, dissect real business models, and understand how zero-to-one products reach early customers.',
    statementEyebrow: 'THE EXPERIENCE',
    statementLines: ['Real Founders.', 'Live Venture Sprints.', 'Zero to One.'],
    statementSummary:
      'Founder clinics and campus build studio tracks focused on viable business models and early MVPs.',
    imageUrl: sitePath('/images/learning-journey/year-2.jpg'),
    imageAlt: 'MEC undergraduate prototyping startup software products on campus',
    imagePosition: '50% 22%',
    imageCaption: 'FOUNDER CLINICS & VENTURE SPRINTS · MEC CAMPUS',
    imageMetric: '0 → 1 VENTURE TRACK',
    pillars: [
      {
        code: '02.A',
        title: 'Founder Breakdowns',
        copy: 'Examine unit economics, distribution, and real customer discovery.',
      },
      {
        code: '02.B',
        title: 'Prototype Validation',
        copy: 'Turn problem theses into shipped web MVPs with campus cohorts.',
      },
      {
        code: '02.C',
        title: 'Pitch & Iterate',
        copy: 'Defend product bets before alumni founders and operators.',
      },
    ],
    ctaLabel: 'Ask about the Startup Track',
    ctaHref: sitePath('/contact-us?interest=Startup+and+entrepreneurship'),
  },
  {
    id: 'technology',
    index: '03',
    shortLabel: 'Technology',
    titleLead: 'Technology',
    titleEmphasis: 'Immersion.',
    description:
      'Explore emerging technologies through intensive workshops, systems experiments, and hands-on engineering challenges.',
    statementEyebrow: 'THE EXPERIENCE',
    statementLines: ['AI, Cloud & Systems.', 'Weekly Workshops.', 'Built First-Hand.'],
    statementSummary:
      'Weekly sprint workshops focused on applied prototyping, instrumentation and real systems benchmarking.',
    imageUrl: sitePath('/images/learning-journey/year-1.jpg'),
    imageAlt: 'Undergraduate students collaborating in systems and computing labs',
    imagePosition: '50% 35%',
    imageCaption: 'SYSTEMS, AI & CLOUD LABS · VELLARAI CAMPUS',
    imageMetric: '20+ PRODUCTION STACKS',
    pillars: [
      {
        code: '03.A',
        title: 'Deep Technical Sprints',
        copy: 'Ship distributed backends, kernels, and applied model pipelines.',
      },
      {
        code: '03.B',
        title: 'Hardware & Cloud Labs',
        copy: 'Benchmark containers, inference latency, and production reliability.',
      },
      {
        code: '03.C',
        title: 'Open-Source Output',
        copy: 'Maintain documented engineering portfolios every single term.',
      },
    ],
    ctaLabel: 'See Campus Labs',
    ctaHref: sitePath('/campus-life'),
  },
  {
    id: 'global',
    index: '04',
    shortLabel: 'Global',
    titleLead: 'Global',
    titleEmphasis: 'Immersion.',
    description:
      'Discover international academic environments, global engineering cultures, and cross-border pathways beyond traditional classrooms.',
    statementEyebrow: 'THE EXPERIENCE',
    statementLines: ['Global Exchanges.', 'Shared Research.', 'Across Borders.'],
    statementSummary:
      'Annual international mobility windows connecting cohorts to global research labs and graduate study.',
    imageUrl: sitePath('/images/mec-campus-building.jpg'),
    imageAlt: 'Madras Engineering College architectural campus building',
    imagePosition: '50% 45%',
    imageCaption: 'GLOBAL PATHWAYS & RESEARCH EXCHANGES',
    imageMetric: 'INTERNATIONAL COHORTS',
    pillars: [
      {
        code: '04.A',
        title: 'Academic Exchanges',
        copy: 'Connect directly with international partner faculties and cohorts.',
      },
      {
        code: '04.B',
        title: 'Research Collaborations',
        copy: 'Contribute to cross-border labs and peer-reviewed publications.',
      },
      {
        code: '04.C',
        title: 'Higher-Study Readiness',
        copy: 'Build research statements and portfolios for global universities.',
      },
    ],
    ctaLabel: 'Explore Study Abroad',
    ctaHref: sitePath('/study-abroad'),
  },
];

/**
 * Full-viewport editorial immersion tracks pairing oversized statements, track navigation,
 * experience outcomes, and documentary campus photography.
 */
export default function ProgramImmersionsEditorial() {
  return (
    <ParallaxScrollFeatureSection
      id="immersions"
      eyebrow="IMMERSIONS AT MEC"
      heading="Learning Beyond the Classroom."
      items={IMMERSION_PARALLAX_ITEMS}
    />
  );
}
