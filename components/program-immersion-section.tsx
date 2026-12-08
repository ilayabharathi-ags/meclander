import { SiAnthropic, SiCursor, SiDocker, SiFigma, SiGithub, SiGithubcopilot, SiHuggingface, SiJupyter, SiNotion, SiPython, SiVercel } from 'react-icons/si';
import type { IconType } from 'react-icons';
import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import type { Program } from '@/lib/programs';
import './program-immersion-section.css';

function ImmersionIcons({ icons }: { icons: IconType[] }) {
  return (
    <div className="mec-immersion-icons" aria-hidden="true">
      {icons.map((Icon, index) => (
        <span key={index}><Icon focusable="false" /></span>
      ))}
    </div>
  );
}

export default function ProgramImmersionSection({
  program,
}: {
  program: Program;
}) {
  return (
    <FlowArt className="mec-immersion-art" aria-label="Program immersion journey">
      <FlowSection
        aria-label="01 — Immersion Philosophy"
        className="mec-immersion-section mec-immersion-section--white"
      >
        <p className="mec-immersion-eyebrow">01 — Immersion</p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-heading-wrap">
          <h2 className="mec-immersion-display">
            Learn
            <br />
            Without Walls
          </h2>
          <ImmersionIcons icons={[SiPython, SiJupyter, SiHuggingface]} />
        </div>
        <hr className="mec-immersion-rule" />
        <p className="mec-immersion-lead mec-immersion-lead--bottom">
          Every {program.degree} student in {program.title} steps out of passive lectures into
          active engineering studios, live sprints, and real problem statements from semester one.
        </p>
      </FlowSection>

      <FlowSection
        aria-label="02 — Studio Immersion"
        className="mec-immersion-section mec-immersion-section--dark"
      >
        <p className="mec-immersion-eyebrow">02 — Studio Sprints</p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-heading-wrap">
          <h2 className="mec-immersion-display">
            Build First
            <br />
            Always
          </h2>
          <ImmersionIcons icons={[SiFigma, SiCursor, SiAnthropic]} />
        </div>
        <hr className="mec-immersion-rule" />
        <p className="mec-immersion-lead">
          {program.sectionTitle} Dedicated immersion blocks turn core concepts into working
          software, architectures, and deployed prototypes.
        </p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-grid">
          <div>
            <h3>Discovery Sprints</h3>
            <p>
              Investigate real industry problem statements before writing code, validating user needs
              and system constraints.
            </p>
          </div>
          <div>
            <h3>Mentor Clinics</h3>
            <p>
              Weekly architecture critiques and pair debugging with practicing engineers, founders,
              and faculty leads.
            </p>
          </div>
          <div>
            <h3>Demo Days</h3>
            <p>
              Present live builds each semester to industry panels, alumni builders, and visiting
              startup teams.
            </p>
          </div>
        </div>
      </FlowSection>

      <FlowSection
        aria-label="03 — How Immersion Works"
        className="mec-immersion-section mec-immersion-section--lime"
      >
        <p className="mec-immersion-eyebrow">03 — How immersion works</p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-heading-wrap">
          <h2 className="mec-immersion-display">
            Show Up.
            <br />
            Ship Real.
          </h2>
          <ImmersionIcons icons={[SiGithub, SiGithubcopilot, SiVercel]} />
        </div>
        <hr className="mec-immersion-rule" />
        <p className="mec-immersion-lead">
          From guided foundations in year one to autonomous industry residencies by graduation.
        </p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-grid">
          <div>
            <h3>01 — Shadow</h3>
            <p>
              Observe production engineering workflows, real incident debugging, and campus lab
              tooling from day one.
            </p>
          </div>
          <div>
            <h3>02 — Prototype</h3>
            <p>
              Convert semester modules into deployed team experiments using modern cloud, AI, and
              testing stacks.
            </p>
          </div>
          <div>
            <h3>03 — Launch</h3>
            <p>
              Graduate with a verified body of shipped systems, startup ventures, or research tracks.
            </p>
          </div>
        </div>
      </FlowSection>

      <FlowSection
        aria-label="04 — Immersion Impact"
        className="mec-immersion-section mec-immersion-section--black"
      >
        <p className="mec-immersion-eyebrow">04 — The ecosystem</p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-heading-wrap">
          <h2 className="mec-immersion-display">
            Built For
            <br />
            The Future
          </h2>
          <ImmersionIcons icons={[SiNotion, SiHuggingface, SiDocker]} />
        </div>
        <hr className="mec-immersion-rule" />
        <p className="mec-immersion-lead">
          {program.entrepreneurship}
        </p>
        <hr className="mec-immersion-rule" />
        <div className="mec-immersion-grid">
          <div>
            <h3>8 Semesters</h3>
            <p>
              Progressive studio immersion woven into every semester alongside core academic rigor.
            </p>
          </div>
          <div>
            <h3>20+ Tools</h3>
            <p>
              Free student developer credits across cloud infrastructure, AI APIs, and modern dev
              workflows.
            </p>
          </div>
          <div>
            <h3>100% Applied</h3>
            <p>
              Every graduate builds a tangible portfolio across systems engineering and product
              execution.
            </p>
          </div>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
