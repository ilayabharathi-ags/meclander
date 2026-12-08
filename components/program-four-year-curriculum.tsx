import type { Program } from '@/lib/programs';
import CurriculumCards, {
  type CurriculumCardItem,
  type CurriculumDeliverable,
  type CurriculumModuleItem,
  type CurriculumToolItem,
} from '@/components/ui/curriculum-cards';
import './program-four-year-curriculum.css';

type YearSpec = {
  title: string;
  overview?: string;
  subtitle: string;
  description?: string;
  tags: string[];
  modules: [CurriculumModuleItem, CurriculumModuleItem];
  tools: CurriculumToolItem[];
  deliverables: [CurriculumDeliverable, CurriculumDeliverable, CurriculumDeliverable];
};

const yearSpecsByProgram: Record<string, [YearSpec, YearSpec, YearSpec, YearSpec]> = {
  'be-computer-science-engineering': [
    {
      title: 'Foundations',
      overview: 'Programming & Problem Solving',
      subtitle: 'Programming & Logic, 2026',
      description: 'Learn to break complex problems into steps and express solutions in production code.',
      tags: ['Python', 'Linux', 'Git'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Computational Thinking & Logic',
          outcome: 'Introduction to Python, discrete mathematics, and digital logic design.',
          tags: ['Python', 'Linux', 'Git', 'Logic Design'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Object-Oriented Software & Web',
          outcome: 'Object-oriented programming, C foundations, and responsive frontend systems.',
          tags: ['C Programming', 'OOP', 'Frontend UI', 'Data Logic'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Core Language' },
        { id: 'vscode', name: 'VS Code', role: 'Code Editor' },
        { id: 'git', name: 'Git', role: 'Version Control' },
        { id: 'github', name: 'GitHub', role: 'Code Hosting' },
        { id: 'linux', name: 'Linux', role: 'OS & Shell' },
        { id: 'figma', name: 'Figma', role: 'UI Wireframes' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'CLI Utilities & Web App', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Live Code Walkthroughs', icon: 'compass' },
      ],
    },
    {
      title: 'Data Structures',
      overview: 'Core Systems & Algorithms',
      subtitle: 'Algorithms & Systems, 2026',
      tags: ['C++', 'Java', 'SQL'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Algorithms & Memory Efficiency',
          outcome: 'Trees, graphs, dynamic programming, and complexity analysis in C++ and Java.',
          tags: ['C++', 'Trees & Graphs', 'Complexity', 'Testing'],
          icon: 'cpu',
        },
        {
          semester: 'Semester 04',
          title: 'Relational Data & Backend APIs',
          outcome: 'Database normalization, query tuning, and type-safe backend services.',
          tags: ['PostgreSQL', 'TypeScript', 'REST APIs', 'Indexing'],
          icon: 'boxes',
        },
      ],
      tools: [
        { id: 'cpp', name: 'C++', role: 'Systems & DSA' },
        { id: 'java', name: 'Java', role: 'OOP & Backend' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'Relational DB' },
        { id: 'typescript', name: 'TypeScript', role: 'Typed APIs' },
        { id: 'postman', name: 'Postman', role: 'API Testing' },
        { id: 'bash', name: 'GNU Bash', role: 'Automation' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Query Engine & API Suite', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Benchmark & Schema Review', icon: 'compass' },
      ],
    },
    {
      title: 'Architecture & Systems',
      overview: 'Operating Systems & Databases',
      subtitle: 'Operating Systems & AI, 2026',
      tags: ['OS', 'PyTorch', 'Cloud'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Operating Systems & Concurrency',
          outcome: 'Process scheduling, virtual memory, distributed caching, and containerized runtime.',
          tags: ['Kernel', 'Concurrency', 'Docker', 'Caching'],
          icon: 'terminal',
        },
        {
          semester: 'Semester 06',
          title: 'Cloud Services & Applied AI',
          outcome: 'Full-stack microservices, cloud deployment, and neural model integration.',
          tags: ['Node.js', 'PyTorch', 'AWS', 'NoSQL'],
          icon: 'sparkles',
        },
      ],
      tools: [
        { id: 'docker', name: 'Docker', role: 'Containers' },
        { id: 'pytorch', name: 'PyTorch', role: 'Deep Learning' },
        { id: 'redis', name: 'Redis', role: 'In-Memory Cache' },
        { id: 'nodejs', name: 'Node.js', role: 'Runtime' },
        { id: 'aws', name: 'AWS', role: 'Cloud Infra' },
        { id: 'mongodb', name: 'MongoDB', role: 'Document Store' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Distributed Microservice', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Architecture Critique', icon: 'shield' },
      ],
    },
    {
      title: 'Software Engineering',
      overview: 'Computer Networks & Capstone',
      subtitle: 'Capstone & Systems, 2026',
      tags: ['System Design', 'DevOps', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'Distributed Networks & DevOps',
          outcome: 'TCP/IP internals, automated CI/CD pipelines, infrastructure as code, and observability.',
          tags: ['Kubernetes', 'CI/CD', 'Telemetry', 'Networking'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Production Engineering Capstone',
          outcome: 'Design, ship, monitor, and defend a real-world software product with industry mentors.',
          tags: ['System Design', 'Security', 'Edge Deploy', 'Demo Day'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'kubernetes', name: 'Kubernetes', role: 'Orchestration' },
        { id: 'terraform', name: 'Terraform', role: 'Infra as Code' },
        { id: 'githubactions', name: 'GitHub Actions', role: 'CI/CD' },
        { id: 'vercel', name: 'Vercel', role: 'Edge Deploy' },
        { id: 'prometheus', name: 'Prometheus', role: 'Metrics' },
        { id: 'grafana', name: 'Grafana', role: 'Observability' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Production Capstone App', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'Industry Panel Demo Day', icon: 'shield' },
      ],
    },
  ],

  'btech-artificial-intelligence-data-science-aids': [
    {
      title: 'Data Logic',
      subtitle: 'Python & Data Handling, 2026',
      tags: ['Python', 'NumPy', 'SQL'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Pythonic Computing & Matrices',
          outcome: 'Vectorized computing, linear algebra workflows, and reproducible notebooks.',
          tags: ['Python', 'NumPy', 'Linear Algebra', 'Git'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Data Wrangling & Relational SQL',
          outcome: 'Data cleaning pipelines, joins, aggregations, and schema modelling.',
          tags: ['Pandas', 'PostgreSQL', 'ETL Basics', 'Data Cleaning'],
          icon: 'boxes',
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Data Scripting' },
        { id: 'jupyter', name: 'Jupyter', role: 'Notebooks' },
        { id: 'numpy', name: 'NumPy', role: 'Array Math' },
        { id: 'pandas', name: 'Pandas', role: 'DataFrames' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'SQL Engine' },
        { id: 'vscode', name: 'VS Code', role: 'IDE' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Automated ETL Notebook', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Dataset Audit & Review', icon: 'compass' },
      ],
    },
    {
      title: 'Statistical AI',
      subtitle: 'Probability & Analytics, 2026',
      tags: ['Pandas', 'Stats', 'EDA'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Statistical Inference & Experimentation',
          outcome: 'Probability distributions, A/B testing, hypothesis validation, and regression.',
          tags: ['Hypothesis Testing', 'Probability', 'Bayesian', 'EDA'],
          icon: 'flask',
        },
        {
          semester: 'Semester 04',
          title: 'Classical ML & Feature Craft',
          outcome: 'Feature pipelines, ensemble trees, clustering, and evaluation metrics.',
          tags: ['Scikit-Learn', 'Feature Eng.', 'Clustering', 'Metrics'],
          icon: 'cpu',
        },
      ],
      tools: [
        { id: 'scikitlearn', name: 'Scikit-Learn', role: 'Classical ML' },
        { id: 'pandas', name: 'Pandas', role: 'Analytics' },
        { id: 'streamlit', name: 'Streamlit', role: 'Data Apps' },
        { id: 'metabase', name: 'Metabase', role: 'BI Dashboards' },
        { id: 'git', name: 'Git', role: 'Versioning' },
        { id: 'github', name: 'GitHub', role: 'Collaboration' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Interactive BI Forecast App', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Model Metric Benchmark', icon: 'compass' },
      ],
    },
    {
      title: 'ML Systems',
      subtitle: 'Supervised & Deep Learning, 2026',
      tags: ['PyTorch', 'Scikit', 'NLP'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Deep Neural Networks & NLP',
          outcome: 'CNNs, transformers, embeddings, and domain fine-tuning with PyTorch.',
          tags: ['PyTorch', 'Transformers', 'NLP', 'Embeddings'],
          icon: 'sparkles',
        },
        {
          semester: 'Semester 06',
          title: 'Distributed Big Data & Warehouses',
          outcome: 'Large-scale streaming and batch pipelines across modern cloud data lakes.',
          tags: ['Apache Spark', 'Snowflake', 'Data Lakes', 'FastAPI'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'pytorch', name: 'PyTorch', role: 'Deep Learning' },
        { id: 'huggingface', name: 'Hugging Face', role: 'Model Hub' },
        { id: 'spark', name: 'Apache Spark', role: 'Big Data' },
        { id: 'snowflake', name: 'Snowflake', role: 'Data Cloud' },
        { id: 'fastapi', name: 'FastAPI', role: 'Model APIs' },
        { id: 'docker', name: 'Docker', role: 'Packaging' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Live NLP Inference Service', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Pipeline Load Testing', icon: 'shield' },
      ],
    },
    {
      title: 'AI Studio',
      subtitle: 'Visualisation & Capstone, 2026',
      tags: ['MLOps', 'BI', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'MLOps, Drift & Experiment Tracking',
          outcome: 'Model registries, automated retraining workflows, and production monitoring.',
          tags: ['MLflow', 'Databricks', 'Feature Store', 'CI/CD'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Applied AI & Decision Capstone',
          outcome: 'Ship an end-to-end data product combining live telemetry, ML, and executive BI.',
          tags: ['Agents', 'Cloud Deploy', 'AI Ethics', 'Capstone'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'mlflow', name: 'MLflow', role: 'Experimentation' },
        { id: 'databricks', name: 'Databricks', role: 'Lakehouse' },
        { id: 'langchain', name: 'LangChain', role: 'AI Workflows' },
        { id: 'gcp', name: 'Google Cloud', role: 'Vertex & Cloud' },
        { id: 'grafana', name: 'Grafana', role: 'Model Telemetry' },
        { id: 'anthropic', name: 'Anthropic', role: 'LLM Eval' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'End-to-End AI Product', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'Industry Panel Demo Day', icon: 'shield' },
      ],
    },
  ],

  'be-computer-science-engineering-aiml': [
    {
      title: 'Foundations',
      subtitle: 'Computing & Python Logic, 2026',
      tags: ['Python', 'Linear Alg', 'Git'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Computational Logic & Linear Algebra',
          outcome: 'Python engineering, matrix operations, and mathematical foundations for ML.',
          tags: ['Python', 'Linear Algebra', 'Git', 'Linux'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Structured Software & Calculus',
          outcome: 'Multivariable optimization, C/C++ basics, and interactive notebook tooling.',
          tags: ['Calculus', 'NumPy', 'C++', 'OOP'],
          icon: 'flask',
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Core Language' },
        { id: 'numpy', name: 'NumPy', role: 'Tensor Math' },
        { id: 'jupyter', name: 'Jupyter', role: 'Experiments' },
        { id: 'vscode', name: 'VS Code', role: 'Code Editor' },
        { id: 'git', name: 'Git', role: 'Version Control' },
        { id: 'linux', name: 'Linux', role: 'Shell & CLI' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Gradient Descent Visualizer', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Code & Math Walkthrough', icon: 'compass' },
      ],
    },
    {
      title: 'Algorithms',
      subtitle: 'Structures & Optimisation, 2026',
      tags: ['C++', 'Graphs', 'Math'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Search, Graphs & Heuristic AI',
          outcome: 'Graph traversal, A* search, constraint satisfaction, and algorithm optimization.',
          tags: ['C++', 'Graphs', 'Heuristics', 'Optimization'],
          icon: 'cpu',
        },
        {
          semester: 'Semester 04',
          title: 'Statistical Learning & Data Pipelines',
          outcome: 'Supervised models, cross-validation, and high-throughput SQL/Python pipelines.',
          tags: ['Scikit-Learn', 'Pandas', 'PostgreSQL', 'Validation'],
          icon: 'boxes',
        },
      ],
      tools: [
        { id: 'cpp', name: 'C++', role: 'Fast Algorithms' },
        { id: 'scikitlearn', name: 'Scikit-Learn', role: 'ML Modeling' },
        { id: 'pandas', name: 'Pandas', role: 'Data Prep' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'Vector & SQL' },
        { id: 'github', name: 'GitHub', role: 'Code Reviews' },
        { id: 'cursor', name: 'Cursor', role: 'AI Coding' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Heuristic Pathfinding Engine', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Benchmark & Ablation Lab', icon: 'compass' },
      ],
    },
    {
      title: 'Neural Nets',
      subtitle: 'Deep Learning & Vision, 2026',
      tags: ['PyTorch', 'Transformers', 'CV'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Deep Architectures & Computer Vision',
          outcome: 'Backpropagation from scratch, CNNs, object detection, and real-time vision.',
          tags: ['PyTorch', 'OpenCV', 'TensorFlow', 'Vision'],
          icon: 'sparkles',
        },
        {
          semester: 'Semester 06',
          title: 'Transformers & Foundation Models',
          outcome: 'Attention mechanisms, LoRA fine-tuning, retrieval augmentation, and GPU workflows.',
          tags: ['Hugging Face', 'Transformers', 'RAG', 'Docker'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'pytorch', name: 'PyTorch', role: 'Neural Nets' },
        { id: 'tensorflow', name: 'TensorFlow', role: 'Training' },
        { id: 'opencv', name: 'OpenCV', role: 'Computer Vision' },
        { id: 'huggingface', name: 'Hugging Face', role: 'Transformers' },
        { id: 'docker', name: 'Docker', role: 'GPU Containers' },
        { id: 'fastapi', name: 'FastAPI', role: 'Model Serving' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Fine-Tuned Vision/LLM API', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Model Eval & Latency Audit', icon: 'shield' },
      ],
    },
    {
      title: 'Applied AI',
      subtitle: 'Production Models & Ethics, 2026',
      tags: ['Agents', 'Inference', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'Agentic Systems & Low-Latency Inference',
          outcome: 'Tool-calling AI agents, eval harnesses, quantization, and cloud GPU serving.',
          tags: ['LangChain', 'Agents', 'Eval Suites', 'Quantization'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Responsible AI & Production Capstone',
          outcome: 'Launch a guarded, monitored AI application with safety benchmarks and live users.',
          tags: ['AI Safety', 'MLflow', 'Cloud Deploy', 'Demo Day'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'langchain', name: 'LangChain', role: 'Agent Orchestration' },
        { id: 'anthropic', name: 'Anthropic', role: 'Reasoning APIs' },
        { id: 'mlflow', name: 'MLflow', role: 'Eval Tracking' },
        { id: 'kubernetes', name: 'Kubernetes', role: 'Inference Scale' },
        { id: 'aws', name: 'AWS', role: 'Cloud GPUs' },
        { id: 'vercel', name: 'Vercel', role: 'AI Frontend' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Autonomous Agent Product', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'Safety & Eval Defense', icon: 'shield' },
      ],
    },
  ],

  'be-computer-science-business-systems-csbs': [
    {
      title: 'Computing Core',
      subtitle: 'Software & Business Logic, 2026',
      tags: ['Python', 'Web', 'Git'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Software Logic & Problem Framing',
          outcome: 'Programming fundamentals paired with structured user and business problem discovery.',
          tags: ['Python', 'Git', 'Logic', 'User Needs'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Interactive Web & Design Systems',
          outcome: 'Modern web interfaces, component architecture, and rapid product prototyping.',
          tags: ['React', 'Figma', 'TypeScript', 'Prototyping'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Business Logic' },
        { id: 'react', name: 'React', role: 'Web Interfaces' },
        { id: 'figma', name: 'Figma', role: 'Product Design' },
        { id: 'notion', name: 'Notion', role: 'Product Specs' },
        { id: 'vscode', name: 'VS Code', role: 'IDE' },
        { id: 'git', name: 'Git', role: 'Version Control' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Clickable SaaS Prototype', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Product Pitch & Code Review', icon: 'compass' },
      ],
    },
    {
      title: 'Info Systems',
      subtitle: 'Databases & Workflows, 2026',
      tags: ['SQL', 'ERP', 'APIs'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Enterprise Data & Information Systems',
          outcome: 'Relational database modelling, transactional integrity, and organizational workflows.',
          tags: ['PostgreSQL', 'Data Models', 'Transactions', 'ERP'],
          icon: 'boxes',
        },
        {
          semester: 'Semester 04',
          title: 'Service Integration & API Contracts',
          outcome: 'Connecting payment, CRM, and internal services using documented REST APIs.',
          tags: ['Node.js', 'Postman', 'Swagger', 'Webhooks'],
          icon: 'cpu',
        },
      ],
      tools: [
        { id: 'postgresql', name: 'PostgreSQL', role: 'Core Database' },
        { id: 'nodejs', name: 'Node.js', role: 'API Services' },
        { id: 'typescript', name: 'TypeScript', role: 'Full-Stack' },
        { id: 'postman', name: 'Postman', role: 'API Workflows' },
        { id: 'swagger', name: 'Swagger', role: 'API Specs' },
        { id: 'github', name: 'GitHub', role: 'Team Delivery' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Multi-Role Workflow Portal', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Schema & API Audit', icon: 'compass' },
      ],
    },
    {
      title: 'Product Analytics',
      subtitle: 'Strategy & Data Modelling, 2026',
      tags: ['Analytics', 'Cloud', 'BI'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Decision Intelligence & Telemetry',
          outcome: 'Product funnels, cohort analytics, and executive dashboards backed by clean SQL.',
          tags: ['Snowflake', 'Metabase', 'Pandas', 'Funnels'],
          icon: 'flask',
        },
        {
          semester: 'Semester 06',
          title: 'Cloud Platforms & AI Operations',
          outcome: 'Deploying scalable business apps with automated AI copilots and cloud backends.',
          tags: ['AWS', 'Docker', 'AI Copilots', 'Firebase'],
          icon: 'sparkles',
        },
      ],
      tools: [
        { id: 'snowflake', name: 'Snowflake', role: 'Data Warehouse' },
        { id: 'metabase', name: 'Metabase', role: 'Analytics BI' },
        { id: 'pandas', name: 'Pandas', role: 'Forecasting' },
        { id: 'aws', name: 'AWS', role: 'Cloud Hosting' },
        { id: 'docker', name: 'Docker', role: 'Containers' },
        { id: 'firebase', name: 'Firebase', role: 'Realtime Sync' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Executive Analytics Suite', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Case Study & KPI Review', icon: 'shield' },
      ],
    },
    {
      title: 'Enterprise Build',
      subtitle: 'Delivery & Capstone Launch, 2026',
      tags: ['Architecture', 'Agile', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'Enterprise Architecture & Delivery',
          outcome: 'Designing resilient multi-tenant systems, SLAs, and release pipelines.',
          tags: ['Next.js', 'Multi-Tenant', 'CI/CD', 'SLAs'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Venture & Enterprise Capstone',
          outcome: 'Ship a customer-validated digital product with live metrics and go-to-market plan.',
          tags: ['Product Launch', 'Observability', 'Strategy', 'Demo Day'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'nextjs', name: 'Next.js', role: 'Web Platform' },
        { id: 'vercel', name: 'Vercel', role: 'Production Ship' },
        { id: 'githubactions', name: 'GitHub Actions', role: 'CI/CD' },
        { id: 'anthropic', name: 'Anthropic', role: 'AI Workflows' },
        { id: 'grafana', name: 'Grafana', role: 'SLA Metrics' },
        { id: 'copilot', name: 'Copilot', role: 'Dev Velocity' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Launched B2B/SaaS Venture', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'Founder & Jury Pitch', icon: 'shield' },
      ],
    },
  ],

  'btech-information-technology-it': [
    {
      title: 'App Basics',
      subtitle: 'Programming & Web Apps, 2026',
      tags: ['Python', 'HTML/CSS', 'Git'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Application Logic & Shell Scripting',
          outcome: 'Python scripting, Linux navigation, and everyday automation workflows.',
          tags: ['Python', 'Linux', 'Bash', 'Git'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Modern Frontend & Component UI',
          outcome: 'Accessible web interfaces, responsive layouts, and interactive browser apps.',
          tags: ['React', 'Figma', 'Responsive UI', 'GitHub'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Scripting' },
        { id: 'react', name: 'React', role: 'Frontend Apps' },
        { id: 'vscode', name: 'VS Code', role: 'Editor' },
        { id: 'linux', name: 'Linux', role: 'System CLI' },
        { id: 'git', name: 'Git', role: 'Source Control' },
        { id: 'figma', name: 'Figma', role: 'UI Design' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Responsive Web Utility', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Live App Walkthrough', icon: 'compass' },
      ],
    },
    {
      title: 'Data & APIs',
      subtitle: 'Databases & Info Systems, 2026',
      tags: ['TypeScript', 'SQL', 'REST'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Information Systems & SQL Design',
          outcome: 'Designing reliable relational and document databases for high-traffic apps.',
          tags: ['PostgreSQL', 'MongoDB', 'Indexing', 'Backups'],
          icon: 'boxes',
        },
        {
          semester: 'Semester 04',
          title: 'Full-Stack APIs & Authentication',
          outcome: 'Building type-safe REST services, auth flows, and automated API test suites.',
          tags: ['TypeScript', 'Node.js', 'Postman', 'Auth'],
          icon: 'cpu',
        },
      ],
      tools: [
        { id: 'typescript', name: 'TypeScript', role: 'Type Safety' },
        { id: 'nodejs', name: 'Node.js', role: 'Backend APIs' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'SQL Store' },
        { id: 'mongodb', name: 'MongoDB', role: 'NoSQL Store' },
        { id: 'postman', name: 'Postman', role: 'API Testing' },
        { id: 'firebase', name: 'Firebase', role: 'Auth & Sync' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Authenticated Web Portal', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'API Contract Verification', icon: 'compass' },
      ],
    },
    {
      title: 'Cloud Security',
      subtitle: 'Networks & Protection, 2026',
      tags: ['Linux', 'Docker', 'AWS'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Connected Networks & Edge Routing',
          outcome: 'DNS, TLS, reverse proxies, load balancing, and packet-level troubleshooting.',
          tags: ['Nginx', 'Cloudflare', 'DNS/TLS', 'Networking'],
          icon: 'terminal',
        },
        {
          semester: 'Semester 06',
          title: 'Cloud Infrastructure & Containers',
          outcome: 'Containerized deployments, IAM policies, and resilient multi-region hosting.',
          tags: ['Docker', 'AWS', 'Azure', 'IAM'],
          icon: 'shield',
        },
      ],
      tools: [
        { id: 'docker', name: 'Docker', role: 'Containers' },
        { id: 'aws', name: 'AWS', role: 'Cloud Infra' },
        { id: 'azure', name: 'Azure', role: 'Enterprise Cloud' },
        { id: 'nginx', name: 'Nginx', role: 'Reverse Proxy' },
        { id: 'cloudflare', name: 'Cloudflare', role: 'Edge & DNS' },
        { id: 'redis', name: 'Redis', role: 'Session Cache' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Hardened Cloud Service', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Network & Failover Drill', icon: 'shield' },
      ],
    },
    {
      title: 'Platform Eng.',
      subtitle: 'Scalable Delivery & Capstone, 2026',
      tags: ['CI/CD', 'Reliability', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'Platform Automation & SRE',
          outcome: 'Kubernetes clusters, CI/CD pipelines, Terraform modules, and incident response.',
          tags: ['Kubernetes', 'Terraform', 'Jenkins', 'SRE'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Connected Systems Capstone',
          outcome: 'Architect, automate, and monitor an enterprise-ready cloud application.',
          tags: ['Grafana', 'Observability', 'Zero-Downtime', 'Demo Day'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'kubernetes', name: 'Kubernetes', role: 'Orchestration' },
        { id: 'terraform', name: 'Terraform', role: 'Provisioning' },
        { id: 'githubactions', name: 'GitHub Actions', role: 'CI/CD' },
        { id: 'jenkins', name: 'Jenkins', role: 'Build Pipelines' },
        { id: 'prometheus', name: 'Prometheus', role: 'Alerting' },
        { id: 'grafana', name: 'Grafana', role: 'Dashboards' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Zero-Downtime Cloud Stack', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'SRE Game-Day & Demo', icon: 'shield' },
      ],
    },
  ],

  'be-computer-science-engineering-cyber-security': [
    {
      title: 'Core Code',
      subtitle: 'Computing & Systems Logic, 2026',
      tags: ['C', 'Python', 'Linux'],
      modules: [
        {
          semester: 'Semester 01',
          title: 'Low-Level C & Memory Safety',
          outcome: 'Pointers, stack/heap internals, and understanding how software fails at memory level.',
          tags: ['C Language', 'Memory Model', 'Python', 'Git'],
          icon: 'code',
        },
        {
          semester: 'Semester 02',
          title: 'Linux Internals & Shell Automation',
          outcome: 'Permissions, process isolation, system logs, and defensive scripting.',
          tags: ['Linux', 'Bash', 'Permissions', 'Audit Logs'],
          icon: 'terminal',
        },
      ],
      tools: [
        { id: 'c', name: 'C', role: 'Memory & Systems' },
        { id: 'python', name: 'Python', role: 'Security Scripts' },
        { id: 'linux', name: 'Linux', role: 'System Internals' },
        { id: 'bash', name: 'GNU Bash', role: 'Shell Ops' },
        { id: 'vscode', name: 'VS Code', role: 'Code Audit' },
        { id: 'git', name: 'Git', role: 'Version Control' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Log Parser & Audit CLI', icon: 'rocket' },
        { label: 'Studio Load', value: '220+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Binary & Memory Lab', icon: 'shield' },
      ],
    },
    {
      title: 'Net Defense',
      subtitle: 'OS & Network Internals, 2026',
      tags: ['TCP/IP', 'Kernel', 'Shell'],
      modules: [
        {
          semester: 'Semester 03',
          title: 'Packet Analysis & Protocol Security',
          outcome: 'Deep packet inspection, firewall rules, TLS handshakes, and DNS defense.',
          tags: ['Wireshark', 'TCP/IP', 'TLS/SSL', 'Firewalls'],
          icon: 'cpu',
        },
        {
          semester: 'Semester 04',
          title: 'OS Hardening & Lab Environments',
          outcome: 'Kernel hardening, isolated virtual ranges, and offensive/defensive baselines.',
          tags: ['Kali Linux', 'Kernel', 'Sandboxing', 'Access Control'],
          icon: 'shield',
        },
      ],
      tools: [
        { id: 'wireshark', name: 'Wireshark', role: 'Packet Analysis' },
        { id: 'kalilinux', name: 'Kali Linux', role: 'Security Lab' },
        { id: 'nginx', name: 'Nginx', role: 'TLS & Proxy' },
        { id: 'cloudflare', name: 'Cloudflare', role: 'DDoS & WAF' },
        { id: 'docker', name: 'Docker', role: 'Isolated Labs' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'Auth & Auditing' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Hardened Network Perimeter', icon: 'rocket' },
        { label: 'Studio Load', value: '240+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Blue-Team Capture Lab', icon: 'shield' },
      ],
    },
    {
      title: 'AppSec',
      subtitle: 'Threat Modelling & Testing, 2026',
      tags: ['Crypto', 'OWASP', 'Audits'],
      modules: [
        {
          semester: 'Semester 05',
          title: 'Applied Cryptography & Zero Trust',
          outcome: 'Symmetric/asymmetric primitives, key management, JWT security, and identity.',
          tags: ['Cryptography', 'Zero Trust', 'Identity', 'PKI'],
          icon: 'flask',
        },
        {
          semester: 'Semester 06',
          title: 'Web & API Penetration Testing',
          outcome: 'Identifying OWASP Top 10 flaws, intercepting traffic, and patching vulnerable APIs.',
          tags: ['OWASP', 'Burp Suite', 'API Security', 'Code Audit'],
          icon: 'layers',
        },
      ],
      tools: [
        { id: 'burpsuite', name: 'Burp Suite', role: 'AppSec Testing' },
        { id: 'owasp', name: 'OWASP', role: 'Threat Standards' },
        { id: 'postman', name: 'Postman', role: 'API Fuzzing' },
        { id: 'typescript', name: 'TypeScript', role: 'Secure Code' },
        { id: 'github', name: 'GitHub', role: 'Secret Scanning' },
        { id: 'aws', name: 'AWS', role: 'Cloud IAM' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'Full AppSec Audit Report', icon: 'rocket' },
        { label: 'Studio Load', value: '260+ Lab Hours', icon: 'terminal' },
        { label: 'Assessment', value: 'Red vs Blue Simulation', icon: 'shield' },
      ],
    },
    {
      title: 'SecOps Studio',
      subtitle: 'Response & Resilient Design, 2026',
      tags: ['SIEM', 'Forensics', 'Capstone'],
      modules: [
        {
          semester: 'Semester 07',
          title: 'DevSecOps, SIEM & Threat Hunting',
          outcome: 'Automated security gates in CI/CD, Kubernetes policy enforcement, and live telemetry.',
          tags: ['DevSecOps', 'SIEM', 'Container Sec', 'Incident Ops'],
          icon: 'gitbranch',
        },
        {
          semester: 'Semester 08',
          title: 'Resilient Systems & Security Capstone',
          outcome: 'Architect, stress-test, and defend a production platform before an industry jury.',
          tags: ['Forensics', 'Risk Assessment', 'Compliance', 'Demo Day'],
          icon: 'rocket',
        },
      ],
      tools: [
        { id: 'kubernetes', name: 'Kubernetes', role: 'Policy & Pods' },
        { id: 'terraform', name: 'Terraform', role: 'Secure IaC' },
        { id: 'githubactions', name: 'GitHub Actions', role: 'SAST / DAST' },
        { id: 'prometheus', name: 'Prometheus', role: 'Anomaly Alerts' },
        { id: 'grafana', name: 'Grafana', role: 'SOC Telemetry' },
        { id: 'anthropic', name: 'Anthropic', role: 'AI Threat Triage' },
      ],
      deliverables: [
        { label: 'Shipped Build', value: 'SOC-Monitored Platform', icon: 'rocket' },
        { label: 'Studio Load', value: '300+ Studio Hours', icon: 'boxes' },
        { label: 'Assessment', value: 'Live Incident Defense', icon: 'shield' },
      ],
    },
  ],
};

const semesterRanges = ['01–02', '03–04', '05–06', '07–08'];

export default function ProgramFourYearCurriculum({
  program,
}: {
  program: Program;
  applyHref?: string;
}) {
  const specs =
    yearSpecsByProgram[program.slug] ?? yearSpecsByProgram['be-computer-science-engineering'];

  const cards: CurriculumCardItem[] = program.curriculum.map((entry, idx) => {
    const spec = specs[idx];
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${program.slug}-year-${num}`,
      semesters: semesterRanges[idx],
      overview: spec.overview ?? entry.title,
      title: spec.title,
      subtitle: spec.subtitle,
      description: spec.description ?? entry.description,
      modules: spec.modules,
      tools: spec.tools,
      deliverables: spec.deliverables,
      tags: spec.tags,
    };
  });

  return (
    <section
      id="four-year-curriculum"
      className="four-year-curriculum"
      aria-labelledby="four-year-curriculum-heading"
    >
      <CurriculumCards items={cards}>
        <header className="pcur-explorer__heading">
          <p className="pcur__eyebrow">
            {program.degree} {program.title} / 4-YEAR CURRICULUM
          </p>
          <h2 id="four-year-curriculum-heading" className="pcur__heading">
            Four Years.
            <span className="pcur__highlight">Structured to Ship.</span>
          </h2>
          <p className="pcur__subtitle">
            A project-first engineering journey from foundational code to production systems.
            Build, test, and ship real-world software every semester.
          </p>
        </header>
      </CurriculumCards>
    </section>
  );
}
