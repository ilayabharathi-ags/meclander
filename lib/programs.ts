import type { TopicPageContent } from '@/components/topic-page';

type YearOverview = { title: string; description: string };

export type Program = TopicPageContent & {
  slug: string;
  degree: string;
  title: string;
  curriculum: [YearOverview, YearOverview, YearOverview, YearOverview];
  entrepreneurship: string;
  careers: string[];
  classProfile: string;
  profileInterests: string[];
};

export const programs: Program[] = [
  {
    slug: 'be-computer-science-engineering',
    degree: 'B.E.',
    title: 'Computer Science & Engineering',
    curriculum: [
      { title: 'Programming and problem solving', description: 'Learn to break problems into steps and express solutions in code.' },
      { title: 'Data structures and algorithms', description: 'Work with common ways of organising data and compare approaches to solving computing problems.' },
      { title: 'Operating systems and databases', description: 'Explore how operating systems manage resources and how databases store and retrieve information.' },
      { title: 'Computer networks and software engineering', description: 'Connect network concepts with the design, testing and improvement of software.' },
    ],
    entrepreneurship: 'Use software skills to explore a problem, prototype a digital product and learn how technical choices shape an idea.',
    careers: ['Software development', 'Backend and platform engineering', 'Quality engineering', 'Further study and research'],
    classProfile: 'A good fit for curious problem-solvers who enjoy understanding how software works and making ideas useful.',
    profileInterests: ['Coding', 'Logic and puzzles', 'Building apps', 'How systems work'],
    label: 'B.E. / Computer Science & Engineering',
    heading: 'Build a strong foundation.',
    accent: 'Make what’s next.',
    intro: 'Explore the principles behind software and computing, then use them to approach practical problems and build useful systems.',
    sectionTitle: 'Start with the ideas behind modern software.',
    cards: [
      { title: 'Computing fundamentals', body: 'Develop ways to reason about programs, data structures, algorithms and the systems that run software.' },
      { title: 'Software in practice', body: 'Explore how applications are planned, built, tested and improved as requirements change.' },
      { title: 'Systems and problem solving', body: 'Connect core computing concepts to real questions in products, platforms and digital services.' },
    ],
    stepsTitle: 'Learn it. Build it. Keep improving.',
    steps: [
      { title: 'Understand the foundations', body: 'Build familiarity with computing concepts and structured problem solving.' },
      { title: 'Apply your learning', body: 'Use projects and collaborative work to turn concepts into working software.' },
      { title: 'Explore your direction', body: 'Connect your interests with areas such as software, data, AI or systems.' },
    ],
    cta: 'Curious about Computer Science & Engineering?',
    action: 'Ask about the program',
    interest: 'Computer Science & Engineering',
  },
  {
    slug: 'btech-artificial-intelligence-data-science-aids',
    degree: 'B.Tech',
    title: 'Artificial Intelligence & Data Science',
    curriculum: [
      { title: 'Programming and data handling', description: 'Write programs to collect, clean and organise data for analysis.' },
      { title: 'Statistics and data analysis', description: 'Summarise datasets and use statistical reasoning to investigate questions.' },
      { title: 'Machine learning concepts', description: 'Explore how models learn patterns from data and how to evaluate their predictions.' },
      { title: 'Data visualisation and AI applications', description: 'Communicate findings through visualisations and apply AI methods to practical problems.' },
    ],
    entrepreneurship: 'Use data and AI to investigate a real need, test an insight and explore whether it could become a useful product or service.',
    careers: ['Data analysis', 'Data engineering', 'Machine learning', 'Business intelligence'],
    classProfile: 'A good fit for students who like asking questions, finding patterns and explaining what data can tell us.',
    profileInterests: ['Patterns and evidence', 'Mathematics', 'AI applications', 'Visualising information'],
    label: 'B.Tech / Artificial Intelligence & Data Science',
    heading: 'Find patterns in data.',
    accent: 'Build with intelligence.',
    intro: 'Explore how data, statistical thinking and artificial intelligence can help people understand problems and create useful applications.',
    sectionTitle: 'Connect data to decisions and products.',
    cards: [
      { title: 'Data foundations', body: 'Work with the ideas used to collect, prepare, analyse and communicate data.' },
      { title: 'Learning systems', body: 'Explore machine learning and how computational models can identify patterns in data.' },
      { title: 'Applied AI', body: 'Consider where AI tools and data-driven methods can support products and solve practical problems.' },
    ],
    stepsTitle: 'Move from information to application.',
    steps: [
      { title: 'Ask a useful question', body: 'Frame a problem and identify what information could help answer it.' },
      { title: 'Explore the evidence', body: 'Use data and computational methods to test ideas and communicate what you find.' },
      { title: 'Build with care', body: 'Think about how an AI or data application works for people in real settings.' },
    ],
    cta: 'Want to explore AI & Data Science?',
    action: 'Ask about the program',
    interest: 'Artificial Intelligence & Data Science',
  },
  {
    slug: 'be-computer-science-engineering-aiml',
    degree: 'B.E.',
    title: 'Computer Science & Engineering (AI & ML)',
    curriculum: [
      { title: 'Programming and computing foundations', description: 'Build confidence with programming and computational problem-solving.' },
      { title: 'Algorithms and data structures', description: 'Choose data structures and analyse algorithms for different computing tasks.' },
      { title: 'Artificial intelligence concepts', description: 'Explore how AI systems represent problems, reason and make decisions.' },
      { title: 'Machine learning and intelligent applications', description: 'Use machine learning in an application and evaluate how the model behaves within the wider system.' },
    ],
    entrepreneurship: 'Prototype an AI-enabled idea, examine how it behaves and consider the data, users and safeguards a real product needs.',
    careers: ['Software development', 'Machine learning', 'AI application development', 'Further study and research'],
    classProfile: 'A good fit for students who want a strong computing base and are curious about systems that learn from data.',
    profileInterests: ['Coding', 'AI and machine learning', 'Mathematics', 'Building intelligent tools'],
    label: 'B.E. / Computer Science & Engineering (AI & ML)',
    heading: 'Start with computing.',
    accent: 'Explore intelligent systems.',
    intro: 'Bring computer science together with artificial intelligence and machine learning to understand how software can learn from data.',
    sectionTitle: 'Explore the computing behind AI.',
    cards: [
      { title: 'Computer science core', body: 'Build a base in programming, algorithms and the systems used to develop software.' },
      { title: 'AI and machine learning', body: 'Explore computational approaches that learn patterns and support predictions or decisions.' },
      { title: 'Responsible applications', body: 'Consider how intelligent systems are designed, evaluated and used in products.' },
    ],
    stepsTitle: 'Understand the model. Build the system.',
    steps: [
      { title: 'Learn core computing', body: 'Develop the concepts needed to reason about software and computational problems.' },
      { title: 'Explore learning methods', body: 'Study how data and algorithms can be used to create machine learning systems.' },
      { title: 'Put ideas to work', body: 'Connect models with applications, users and the wider software system.' },
    ],
    cta: 'Considering CSE with AI & ML?',
    action: 'Ask about the program',
    interest: 'Computer Science & Engineering (AI & ML)',
  },
  {
    slug: 'be-computer-science-business-systems-csbs',
    degree: 'B.E.',
    title: 'Computer Science & Business Systems',
    curriculum: [
      { title: 'Computing and software foundations', description: 'Learn programming and software concepts that support business applications.' },
      { title: 'Information systems', description: 'Explore how organisations capture, manage and share information across teams and workflows.' },
      { title: 'Business processes and analytics', description: 'Use data to understand business processes and inform decisions.' },
      { title: 'Product and systems thinking', description: 'Shape a technology solution around user needs, workflows and business constraints.' },
    ],
    entrepreneurship: 'Explore how software can solve a business or customer problem, from understanding the need to shaping a product concept.',
    careers: ['Software and systems analysis', 'Business analysis', 'Product operations', 'Technology consulting'],
    classProfile: 'A good fit for students curious about both how technology works and how organisations use it to serve people.',
    profileInterests: ['Technology and business', 'User needs', 'Product ideas', 'Team problem-solving'],
    label: 'B.E. / Computer Science & Business Systems',
    heading: 'Understand technology.',
    accent: 'See the business context.',
    intro: 'Explore computing alongside the systems, decisions and product thinking that shape how organisations use technology.',
    sectionTitle: 'Connect technical work with organisational needs.',
    cards: [
      { title: 'Computing concepts', body: 'Explore software and information systems that support products, services and organisations.' },
      { title: 'Business context', body: 'Consider how teams, processes and user needs influence technology decisions.' },
      { title: 'Product thinking', body: 'Practice connecting a problem, a proposed solution and the people who will use it.' },
    ],
    stepsTitle: 'See the problem from both sides.',
    steps: [
      { title: 'Understand a need', body: 'Explore the context, users and goals behind a business or product challenge.' },
      { title: 'Shape an approach', body: 'Connect technical options with constraints, workflows and desired outcomes.' },
      { title: 'Communicate the value', body: 'Explain how a proposed system could support people and organisations.' },
    ],
    cta: 'Interested in Computer Science & Business Systems?',
    action: 'Ask about the program',
    interest: 'Computer Science & Business Systems',
  },
  {
    slug: 'btech-information-technology-it',
    degree: 'B.Tech',
    title: 'Information Technology',
    curriculum: [
      { title: 'Programming and application development', description: 'Write programs and design applications around everyday needs.' },
      { title: 'Database and information systems', description: 'Explore how applications store, retrieve and share information with databases.' },
      { title: 'Computer networks', description: 'Learn how devices and services communicate across connected systems.' },
      { title: 'Web, cloud and systems administration concepts', description: 'Connect web applications with cloud infrastructure and explore how teams keep systems running.' },
    ],
    entrepreneurship: 'Find an everyday workflow that could work better, then explore how an application or connected service might help.',
    careers: ['Application development', 'IT and systems administration', 'Network engineering', 'Cloud and support engineering'],
    classProfile: 'A good fit for students interested in the applications and infrastructure that keep digital services connected and useful.',
    profileInterests: ['Apps and websites', 'Networks', 'Digital services', 'Practical troubleshooting'],
    label: 'B.Tech / Information Technology',
    heading: 'Make technology work.',
    accent: 'Across connected systems.',
    intro: 'Explore the applications, infrastructure and information systems people and organisations rely on every day.',
    sectionTitle: 'Understand the systems behind digital services.',
    cards: [
      { title: 'Applications and services', body: 'Explore how software applications are designed to support everyday tasks and organisational needs.' },
      { title: 'Networks and infrastructure', body: 'Learn about the connected systems that let devices, services and people exchange information.' },
      { title: 'Information in context', body: 'Consider how data is stored, accessed and managed across digital systems.' },
    ],
    stepsTitle: 'Connect applications, people and infrastructure.',
    steps: [
      { title: 'Explore digital systems', body: 'Understand the parts and relationships that make information technology work.' },
      { title: 'Build and integrate', body: 'Use practical work to connect applications with data and infrastructure.' },
      { title: 'Think about reliability', body: 'Consider how systems can remain useful as needs and environments change.' },
    ],
    cta: 'Exploring Information Technology?',
    action: 'Ask about the program',
    interest: 'Information Technology',
  },
  {
    slug: 'be-computer-science-engineering-cyber-security',
    degree: 'B.E.',
    title: 'Computer Science & Engineering (Cyber Security)',
    curriculum: [
      { title: 'Programming and computing foundations', description: 'Understand how programs are structured and how software behaves.' },
      { title: 'Networks and operating systems', description: 'Explore how operating systems manage users and resources and how networks connect services.' },
      { title: 'Security principles', description: 'Study the principles behind protecting accounts, systems and information.' },
      { title: 'Secure software and risk assessment concepts', description: 'Apply secure design principles and assess risks when planning or reviewing software.' },
    ],
    entrepreneurship: 'Explore how to make a digital product safer from the start, and how trust and security affect whether people use it.',
    careers: ['Security analysis', 'Secure software development', 'Network security', 'Security operations'],
    classProfile: 'A good fit for detail-oriented problem-solvers who enjoy understanding how systems fail and how to make them safer.',
    profileInterests: ['Cyber security', 'Networks', 'Investigating problems', 'Building safer software'],
    label: 'B.E. / Computer Science & Engineering (Cyber Security)',
    heading: 'Build with security',
    accent: 'in mind.',
    intro: 'Explore computing and secure systems, and learn to think critically about protecting software, networks and information.',
    sectionTitle: 'See systems through a security lens.',
    cards: [
      { title: 'Computing foundations', body: 'Understand software, networks and the technical building blocks that security work depends on.' },
      { title: 'Threats and weaknesses', body: 'Explore how vulnerabilities can arise and how to assess systems with care.' },
      { title: 'Defensive thinking', body: 'Consider practices that help teams reduce risk and build more resilient digital services.' },
    ],
    stepsTitle: 'Understand risk. Strengthen systems.',
    steps: [
      { title: 'Learn how systems work', body: 'Build a foundation in computing concepts and connected systems.' },
      { title: 'Look for exposure', body: 'Practice identifying weaknesses and thinking through their possible impact.' },
      { title: 'Design for resilience', body: 'Explore how security can be considered throughout software and system development.' },
    ],
    cta: 'Want to know more about Cyber Security?',
    action: 'Ask about the program',
    interest: 'Computer Science & Engineering (Cyber Security)',
  },
];

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}
