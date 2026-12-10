export interface OutcomeStatMetric {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  description?: readonly [string, string];
  /**
   * Must remain false until the metric is verified against MEC's institutional records.
   */
  verified: boolean;
}

export interface OutcomeSectionConfig {
  eyebrow: string;
  ctaLabel: string;
  ctaHref: string;
  stats: OutcomeStatMetric[];
}

export const DEFAULT_OUTCOME_CONFIG: OutcomeSectionConfig = {
  eyebrow: 'The Outcome',
  ctaLabel: 'Read Student Stories',
  ctaHref: '#student-testimonials',
  stats: [
    {
      id: 'internships',
      value: 20,
      suffix: '+',
      label: 'Internships',
      description: ['Apply classroom skills', 'in a workplace setting.'],
      verified: false,
    },
    {
      id: 'industry-mentors',
      value: 50,
      suffix: '+',
      label: 'Industry Mentors',
      description: ['Get feedback from', 'working professionals.'],
      verified: false,
    },
    {
      id: 'real-projects',
      value: 64,
      suffix: '+',
      label: 'Real Projects',
      description: ['Put ideas to work', 'by building prototypes.'],
      verified: false,
    },
    {
      id: 'hackathons-won',
      value: 18,
      label: 'Hackathons Won',
      description: ['Solve timed challenges', 'and pitch solutions.'],
      verified: false,
    },
    {
      id: 'live-mvps',
      value: 42,
      label: 'Live MVPs',
      verified: false,
    },
    {
      id: 'student-teams',
      value: 130,
      suffix: '+',
      label: 'Student Teams',
      verified: false,
    },
  ],
};
