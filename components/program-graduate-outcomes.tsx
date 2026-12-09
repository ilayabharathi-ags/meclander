import { Code2, Compass, Globe2 } from "lucide-react";
import "./program-graduate-outcomes.css";

type CategoryKey =
  | "ambition"
  | "build"
  | "prepare"
  | "opportunities"
  | "future";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "ambition", label: "Your Ambition" },
  { key: "build", label: "What You Build" },
  { key: "prepare", label: "How We Prepare You" },
  { key: "opportunities", label: "Your Opportunities" },
  { key: "future", label: "Your Future" },
];

type CellContent = {
  heading: string;
  body: string;
};

type Pathway = {
  number: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  cells: Record<CategoryKey, CellContent>;
};

function buildPathways(): Pathway[] {
  return [
    {
      number: "01",
      title: "Become an Engineer",
      subtitle: "Build technology. Solve real-world problems.",
      icon: Code2,
      cells: {
        ambition: {
          heading: "Master Systems Craft",
          body: "Turn core computer science into dependable software architectures.",
        },
        build: {
          heading: "Production Software",
          body: "Deployed APIs, full-stack systems, and verified applications every semester.",
        },
        prepare: {
          heading: "200+ Studio Hours",
          body: "Live code walkthroughs and architecture clinics with senior engineers.",
        },
        opportunities: {
          heading: "Engineering & Platform Roles",
          body: "Internships and full-time offers across 120+ hiring product and tech teams.",
        },
        future: {
          heading: "Technical Leadership",
          body: "Grow from shipping engineer into architect leading critical systems.",
        },
      },
    },
    {
      number: "02",
      title: "Become an Entrepreneur",
      subtitle: "Build products. Launch your own business.",
      icon: Compass,
      cells: {
        ambition: {
          heading: "Solve Real Needs",
          body: "Spot high-friction problems and test solutions directly with users.",
        },
        build: {
          heading: "Working Ventures",
          body: "Focused MVPs, AI-native tools, and shippable early-stage products.",
        },
        prepare: {
          heading: "Startup++ Sprints",
          body: "Founder mentorship, rapid prototyping cycles, and pitch jury reviews.",
        },
        opportunities: {
          heading: "Venture Ecosystem",
          body: "Co-founder matching, angel feedback, and early customer discovery.",
        },
        future: {
          heading: "Independent Founder",
          body: "Build durable product companies grounded in deep engineering judgment.",
        },
      },
    },
    {
      number: "03",
      title: "Pursue Higher Studies Abroad",
      subtitle: "Explore global education. Expand your opportunities.",
      icon: Globe2,
      cells: {
        ambition: {
          heading: "Advance Research",
          body: "Pursue specialized Master’s or doctoral study at global universities.",
        },
        build: {
          heading: "Research Portfolios",
          body: "Empirical capstones, technical writing, and documented system studies.",
        },
        prepare: {
          heading: "Global Advising",
          body: "Structured guidance on destinations, applications, and scholarships.",
        },
        opportunities: {
          heading: "International Campuses",
          body: "Postgraduate pathways across Europe, North America, and Asia Pacific.",
        },
        future: {
          heading: "Global Innovator",
          body: "Contribute to frontier research labs and cross-border engineering teams.",
        },
      },
    },
  ];
}

/**
 * Editorial career outcomes matrix comparing Engineering, Entrepreneurship, and Higher Studies Abroad.
 */
export default function ProgramGraduateOutcomes() {
  const pathways = buildPathways();

  return (
    <section
      id="graduate-outcomes"
      aria-labelledby="graduate-outcomes-heading"
      className="outcomes-matrix"
    >
      <div className="outcomes-matrix-inner">
        <header className="outcomes-matrix-header">
          <div>
            <p className="outcomes-matrix-kicker">
              <span className="outcomes-matrix-kicker-dot" aria-hidden="true" />
              Graduate Outcomes
            </p>
            <h2 id="graduate-outcomes-heading">
              One Degree. <span>Three Futures.</span>
            </h2>
          </div>
          <p className="outcomes-matrix-note">
            Every undergraduate path at MEC develops foundational engineering rigor so graduates can move confidently into industry, ventures, or global research.
          </p>
        </header>

        {/* Desktop 4-Column Continuous Architectural Grid */}
        <div className="outcomes-matrix-grid-wrap">
          <table className="outcomes-matrix-table">
            <caption className="sr-only">
              Comparison of graduate pathways across Engineering, Entrepreneurship, and Higher Studies Abroad
            </caption>
            <colgroup>
              <col />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="outcomes-matrix-corner">
                  <span className="outcomes-matrix-corner-label">Dimension</span>
                </th>
                {pathways.map((pathway) => {
                  const Icon = pathway.icon;
                  return (
                    <th key={pathway.number} scope="col" aria-label={`${pathway.number} — ${pathway.title}`}>
                      <div className="outcomes-pathway-head">
                        <div className="outcomes-pathway-top">
                          <span className="outcomes-pathway-index">{pathway.number}</span>
                          <Icon
                            className="outcomes-pathway-icon size-5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="outcomes-pathway-title">{pathway.title}</div>
                        <p className="outcomes-pathway-sub">{pathway.subtitle}</p>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((category) => (
                <tr key={category.key}>
                  <th scope="row" className="outcomes-row-category">
                    {category.label}
                  </th>
                  {pathways.map((pathway) => {
                    const cell = pathway.cells[category.key];
                    return (
                      <td key={`${pathway.number}-${category.key}`}>
                        <div className="outcomes-cell-title">{cell.heading}</div>
                        <p className="outcomes-cell-desc">{cell.body}</p>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Pathways */}
        <div className="outcomes-mobile-stack">
          {pathways.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <article key={pathway.number} className="outcomes-mobile-pathway">
                <div className="outcomes-mobile-pathway-head">
                  <div className="outcomes-pathway-top">
                    <span className="outcomes-pathway-index">{pathway.number}</span>
                    <Icon
                      className="outcomes-pathway-icon size-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="outcomes-pathway-title">{pathway.title}</h3>
                  <p className="outcomes-pathway-sub">{pathway.subtitle}</p>
                </div>
                <dl className="outcomes-mobile-rows">
                  {CATEGORIES.map((category) => {
                    const cell = pathway.cells[category.key];
                    return (
                      <div key={category.key} className="outcomes-mobile-row">
                        <dt>{category.label}</dt>
                        <dd>
                          <div className="outcomes-cell-title">{cell.heading}</div>
                          <p className="outcomes-cell-desc">{cell.body}</p>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
