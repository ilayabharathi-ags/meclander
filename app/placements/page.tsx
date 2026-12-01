import TopicPage, { type TopicPageContent } from '@/components/topic-page';

export const metadata = { title: "Placements | Madras Engineering College" };

const content: TopicPageContent = {
  "label": "Placements",
  "heading": "Build your skills.",
  "accent": "Shape your future.",
  "intro": "Connect what you learn with what you want to do next. Explore practical preparation, project portfolios and conversations about your career.",
  "sectionTitle": "Readiness starts with doing.",
  "cards": [
    {
      "title": "Technical foundations",
      "body": "Strengthen your approach to programming, problem solving and the technologies relevant to your interests."
    },
    {
      "title": "Work you can show",
      "body": "Turn projects into a portfolio that explains the problem, your contribution and what you learned."
    },
    {
      "title": "Career conversations",
      "body": "Prepare to discuss your skills, present your work and approach interviews with greater confidence."
    }
  ],
  "stepsTitle": "Make your next move count.",
  "steps": [
    {
      "title": "Choose a direction",
      "body": "Identify the roles and skills you want to explore."
    },
    {
      "title": "Build your evidence",
      "body": "Bring together projects and experiences that demonstrate your strengths."
    },
    {
      "title": "Talk to our team",
      "body": "Ask about current placement preparation, internships and recruitment opportunities."
    }
  ],
  "cta": "Ready for what comes next?",
  "action": "Discuss placements",
  "interest": "Placements"
};

export default function Page() {
  return <TopicPage content={content} />;
}
