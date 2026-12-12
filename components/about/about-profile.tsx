import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sitePath } from "@/lib/site-path";

const priorities = [
  ["Engineering fundamentals", "Students build a grounding in computer science and engineering, then use it to make decisions in the lab and studio."],
  ["Learning by building", "Studio sprints give teams room to prototype, test and improve their work against a concrete problem."],
  ["Industry perspective", "Practitioners bring feedback on how engineering teams scope work, weigh trade-offs and deliver products."],
];

const teaching = [
  ["Start with the foundations", "Core coursework gives students the concepts they need to reason about systems and explain their decisions."],
  ["Put theory to work", "Lab work and team projects give students practice turning a specification into something they can test."],
  ["Learn through feedback", "Studio reviews give students opportunities to explain their approach, get feedback and revise their work."],
  ["Prepare for professional practice", "Internships, portfolio reviews and interview preparation help students connect their coursework with career opportunities."],
];

const outcomes = [
  ["92%", "Pre-placement offer rate"],
  ["1,000+", "Internship opportunities"],
  ["140+", "Hiring partners"],
];

const impact = [
  { title: "Engineering programs", description: "See how core coursework, labs and projects fit into MEC’s degrees.", image: "/images/internships/lab-student.jpg", href: "/programs" },
  { title: "Student entrepreneurship", description: "See how students develop ideas, test their assumptions and build prototypes.", image: "/images/startup-process/prototype.jpg", href: "/startup" },
  { title: "Internships and placements", description: "Explore employer connections and preparation for professional practice.", image: "/images/startup-process/launch.jpg", href: "/placements" },
];

export default function AboutProfile() {
  return (
    <div className="ab-profile">
      <section id="school-overview" aria-labelledby="school-overview-title">
        <div className="ab-profile-wrap ab-profile-split">
          <div>
            <p className="ab-profile-label">About the college</p>
            <h2 id="school-overview-title">An engineering education <em>built around practice.</em></h2>
            <p>At Madras Engineering College in Chennai, students connect engineering fundamentals with hands-on projects, industry mentorship and entrepreneurship.</p>
            <div className="ab-profile-links">
              <Link href={sitePath("/programs")}>Explore programs <ArrowUpRight aria-hidden="true" /></Link>
              <Link href={sitePath("/campus-life")}>Campus life <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="ab-profile-photo">
            <Image src={sitePath("/images/mec-campus-building.jpg")} alt="Madras Engineering College campus in Chennai" width={640} height={480} unoptimized />
            <figcaption><span>Chennai, Tamil Nadu</span><span>TNEA code 1203</span></figcaption>
          </figure>
        </div>
      </section>

      <section id="purpose" aria-labelledby="purpose-title">
        <div className="ab-profile-wrap ab-purpose-feature">
          <header>
            <h2 id="purpose-title">Engineering starts <em>with curiosity.</em></h2>
            <p>At MEC, ideas leave the classroom. Students work in teams, test their thinking in the lab and learn to explain the decisions behind what they build.</p>
          </header>
          <figure className="ab-purpose-feature-image">
            <Image src={sitePath("/images/entrepreneurship-student-cutout.png")} alt="" width={800} height={781} unoptimized />
          </figure>
          <div className="ab-purpose-feature-experience">
            <h3>What defines the MEC experience?</h3>
            <p>Engineering fundamentals give students a starting point. Studio projects ask them to use those fundamentals to solve problems, build prototypes and improve their work after feedback.</p>
            <p>Industry mentors bring practical perspectives to that process, helping students explain their choices and prepare for work beyond the classroom.</p>
          </div>
          <div className="ab-purpose-feature-statement">
            <h3>Our purpose</h3>
            <p>We want students to become curious engineers, confident creators and responsible changemakers. Our aim is to connect what students know with what they can do through lab work, studio projects and collaboration.</p>
          </div>
        </div>
      </section>

      <section id="identity" aria-labelledby="identity-title">
        <div className="ab-profile-wrap">
          <p className="ab-profile-label">Identity</p>
          <h2 id="identity-title">What shapes an MEC education</h2>
          <div className="ab-profile-stories">
            {priorities.map(([title, description], index) => (
              <article className="ab-profile-story" key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <Image
                  src={sitePath(`/images/learning-journey/year-${index + 1}.jpg`)}
                  alt=""
                  width={640}
                  height={480}
                  unoptimized
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="teaching" aria-labelledby="teaching-title">
        <div className="ab-profile-wrap ab-profile-split">
          <div>
            <p className="ab-profile-label">How we teach</p>
            <h2 id="teaching-title">From coursework to working prototypes</h2>
            <p>Students practise explaining what they built, how they tested it and what they would improve.</p>
          </div>
          <div className="ab-profile-list">
            {teaching.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="outcomes" aria-labelledby="outcomes-title">
        <div className="ab-profile-wrap">
          <p className="ab-profile-label">Engineering in practice</p>
          <h2 id="outcomes-title">Internships and industry connections</h2>
          <dl className="ab-profile-columns ab-profile-metrics">
            {outcomes.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="affiliation-and-approval" aria-labelledby="affiliations-title">
        <div className="ab-profile-wrap">
          <div className="ab-profile-affiliations">
            <div>
              <h2 id="affiliations-title">Affiliation and approval</h2>
              <p>MEC is affiliated with Anna University and approved by AICTE.</p>
            </div>
            <ul aria-label="Affiliation and approval bodies">
              <li><Image src={sitePath("/awards/anna-university.png")} alt="Anna University" width={72} height={72} unoptimized /></li>
              <li><Image src={sitePath("/awards/aicte.png")} alt="All India Council for Technical Education" width={72} height={72} unoptimized /></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="research-and-impact" aria-labelledby="impact-title">
        <div className="ab-profile-wrap">
          <h2 id="impact-title">Research and making an impact</h2>
          <p>Explore how MEC connects engineering study with prototypes, entrepreneurship and industry experience.</p>
          <div className="ab-profile-columns ab-profile-features">
            {impact.map(({ title, description, image, href }) => (
              <article key={title}>
                <Image src={sitePath(image)} alt="" width={480} height={270} unoptimized />
                <h3>{title}</h3>
                <p>{description}</p>
                <Link href={sitePath(href)}>Explore {title.toLowerCase()} <ArrowUpRight aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="student-achievement" aria-labelledby="achievement-title">
        <div className="ab-profile-wrap ab-profile-split">
          <figure className="ab-profile-photo">
            <Image src={sitePath("/images/learning-journey/year-4.jpg")} alt="" width={640} height={480} unoptimized />
          </figure>
          <div>
            <h2 id="achievement-title">Supporting student achievement</h2>
            <p>Students can speak with the admissions team about merit-based scholarships, eligibility and the application process.</p>
            <div className="ab-profile-links">
              <Link href={sitePath("/contact-us?interest=Admissions")}>Ask about scholarships <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" aria-labelledby="leadership-title">
        <div className="ab-profile-wrap">
          <p className="ab-profile-label">Leadership</p>
          <h2 id="leadership-title">The teams behind the student experience</h2>
          <div className="ab-profile-columns ab-profile-leadership">
            <article>
              <h3>Academic Governance &amp; Faculty Board</h3>
              <p>The board oversees the curriculum, examinations and lab progression across MEC’s undergraduate engineering programs.</p>
            </article>
            <article>
              <h3>Career Development &amp; Placement Directorate</h3>
              <p>The placement team builds relationships with employers and supports students through internships, portfolio reviews and interview preparation.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="next-step" aria-labelledby="next-step-title">
        <div className="ab-profile-wrap ab-profile-split">
          <div>
            <p className="ab-profile-label">Next steps</p>
            <h2 id="next-step-title">Find your path at MEC</h2>
            <p>Explore the engineering programs or speak with the admissions team about applying.</p>
          </div>
          <div className="ab-profile-links">
            <Link href={sitePath("/programs")}>Explore programs <ArrowUpRight aria-hidden="true" /></Link>
            <Link href={sitePath("/contact-us?interest=Admissions")}>Admissions <ArrowUpRight aria-hidden="true" /></Link>
            <Link href={sitePath("/contact-us")}>Contact MEC <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section id="job-openings" aria-labelledby="job-openings-title">
        <div className="ab-profile-wrap ab-profile-split">
          <h2 id="job-openings-title">Job openings</h2>
          <div>
            <p>Interested in working at Madras Engineering College? Contact MEC to ask about current faculty, administrative or campus roles and how to apply.</p>
            <div className="ab-profile-links">
              <Link href={sitePath("/contact-us?interest=Job+openings")}>Enquire about openings <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
