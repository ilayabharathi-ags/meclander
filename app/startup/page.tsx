import { AiBootcamps } from "@/components/ui/ai-bootcamps";
import StartupExplore from '@/components/startup-explore';
import { Feature } from "@/components/ui/feature";
import LearnFromIndustry from "@/components/ui/learn-from-industry";
import StatsBento from '@/components/ui/stats-bento';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import './startup-stories.css';
import StartupTools from '@/components/startup-tools';
import StartupSprint from '@/components/startup-sprint';
import AiFirstSection from '@/components/ui/ai-first-section';
import LearningMethodology from '@/components/learning-methodology';
import StartupMindset from '@/components/startup-mindset';
import { HeroSection03 } from '@/components/ui/hero-03';
import TopicPage, { type TopicPageContent } from '@/components/topic-page';

export const metadata = { title: "Start Up | Madras Engineering College" };

const content: TopicPageContent = {
  "label": "Start Up",
  "heading": "Start with an idea.",
  "accent": "Build something real.",
  "intro": "Explore technology entrepreneurship at MEC. Bring curiosity, test a problem and discover how an early idea can become a useful product.",
  "sectionTitle": "From “what if” to a first prototype.",
  "cards": [
    {
      "title": "Find a real problem",
      "body": "Look closely at the people you want to help. Understand their needs before deciding what to build."
    },
    {
      "title": "Make a first version",
      "body": "Start small with a prototype that makes your idea tangible and gives people something to try."
    },
    {
      "title": "Learn from feedback",
      "body": "Use conversations and experiments to refine your product, priorities and next steps."
    }
  ],
  "stepsTitle": "Your idea. Your starting point.",
  "steps": [
    {
      "title": "Describe the problem",
      "body": "Explain who faces the problem and why solving it matters."
    },
    {
      "title": "Show your thinking",
      "body": "Bring a sketch, demo or early prototype to start the conversation."
    },
    {
      "title": "Explore support",
      "body": "Ask the MEC team about current startup activities and ways to get involved."
    }
  ],
  "cta": "Have an idea worth exploring?",
  "action": "Talk about your idea",
  "interest": "Startup and entrepreneurship"
};

export default function Page() {
  return <TopicPage content={content} hero={<HeroSection03 />} exploreSection={<><StartupTools /><StartupExplore /></>} closingSection={<><AiFirstSection theme="startup" /><StartupSprint /><LearningMethodology /><AiBootcamps contactHref="/contact-us" /><LearnFromIndustry /><Feature /><div className="startup-outcomes"><StatsBento label="Culturals & Fun" startupProfiles /></div><div className="startup-stories"><CoverFlowCarousel /></div><StartupMindset /></>} />;
}
