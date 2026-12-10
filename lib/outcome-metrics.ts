export interface OutcomeStatMetric {
  id: string;
  value: number;
  suffix?: string;
  label: string;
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
  ctaLabel: 'Explore Student Outcomes',
  ctaHref: '#graduate-outcomes',
  stats: [
    {
      id: 'internships',
      value: 20,
      suffix: '+',
      label: 'Internships',
      verified: false,
    },
    {
      id: 'industry-mentors',
      value: 50,
      suffix: '+',
      label: 'Industry Mentors',
      verified: false,
    },
    {
      id: 'real-projects',
      value: 64,
      suffix: '+',
      label: 'Real Projects',
      verified: false,
    },
    {
      id: 'hackathons-won',
      value: 18,
      label: 'Hackathons Won',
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
