import type { Program } from '@/lib/programs';
import CurriculumCards, { type CurriculumCardItem } from '@/components/ui/curriculum-cards';
import './program-four-year-curriculum.css';

const yearsByProgram: Record<
  string,
  [CurriculumCardItem, CurriculumCardItem, CurriculumCardItem, CurriculumCardItem]
> = {
  'be-computer-science-engineering': [
    {
      id: 'be-computer-science-engineering-year-01',
      title: 'Foundations',
      shortSubtitle: 'Programming & Problem Solving',
      description: 'Learn to break complex problems into steps and express solutions in production code.',
      coreOutcome:
        'Master modular scripting, Unix terminal tooling, and responsive browser interfaces shipped from clean Git commits.',
      portfolioMilestone: {
        value: 'Public GitHub & Web Demo',
        subtitle: 'Tested CLI utilities paired with a deployed frontend web application.',
      },
      workflowNote: 'CLI-first Linux workflows, Git branching, and weekly peer code reviews.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Computational Thinking & Logic',
          outcome: 'Introduction to Python, discrete mathematics, and digital logic design.',
          tags: ['Python', 'Linux', 'Git', 'Logic Design'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Object-Oriented Software & Web',
          outcome: 'Object-oriented programming, C foundations, and responsive frontend systems.',
          tags: ['C Programming', 'OOP', 'Frontend UI', 'Data Logic'],
        },
      ],
      tools: [
        { id: 'python', name: 'Python', role: 'Core Language' },
        { id: 'vscode', name: 'VS Code', role: 'Code Editor' },
        { id: 'git', name: 'Git', role: 'Version Control' },
        { id: 'github', name: 'GitHub', role: 'Code Hosting' },
        { id: 'linux', name: 'Linux', role: 'OS & Shell' },
        { id: 'figma', name: 'Figma', role: 'UI Wireframes' },
        { id: 'cursor', name: 'Cursor', role: 'AI Code Editor' },
        { id: 'bash', name: 'GNU Bash', role: 'Shell Scripting' },
      ],
      deliverables: [
        {
          label: 'SHIPPED BUILD',
          value: 'CLI Utilities & Web App',
          subtitle: 'Build, test, and package terminal tools and a dynamic web application.',
        },
        {
          label: 'ASSESSMENT',
          value: 'Live Code Walkthroughs',
          subtitle: 'Direct verification and peer reviews of functioning codebases.',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-year-02',
      title: 'Data Structures',
      shortSubtitle: 'Core Systems & Algorithms',
      description:
        'Master algorithmic complexity, memory efficiency, relational databases, and typed backend APIs.',
      coreOutcome:
        'Reason rigorously about time/space complexity while backing typed REST APIs with indexed relational schemas.',
      portfolioMilestone: {
        value: 'Benchmarked API Monorepo',
        subtitle: 'Open-source query benchmark suite and documented Postman API specs.',
      },
      workflowNote: 'Complexity profiling, SQL EXPLAIN plans, and schema-first API tests.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Algorithms & Memory Efficiency',
          outcome: 'Trees, graphs, dynamic programming, and complexity analysis in C++ and Java.',
          tags: ['C++', 'Trees & Graphs', 'Complexity', 'Testing'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'Relational Data & Backend APIs',
          outcome: 'Database normalization, query tuning, and type-safe backend services.',
          tags: ['PostgreSQL', 'TypeScript', 'REST APIs', 'Indexing'],
        },
      ],
      tools: [
        { id: 'cpp', name: 'C++', role: 'Systems & DSA' },
        { id: 'java', name: 'Java', role: 'OOP & Backend' },
        { id: 'postgresql', name: 'PostgreSQL', role: 'Relational DB' },
        { id: 'typescript', name: 'TypeScript', role: 'Typed APIs' },
        { id: 'postman', name: 'Postman', role: 'API Testing' },
        { id: 'react', name: 'React', role: 'Frontend UI' },
        { id: 'nodejs', name: 'Node.js', role: 'API Runtime' },
        { id: 'copilot', name: 'GitHub Copilot', role: 'AI Pair Dev' },
      ],
      deliverables: [
        {
          label: 'SHIPPED BUILD',
          value: 'Query Engine & API Suite',
          subtitle: 'Design and benchmark indexed relational schemas and high-throughput APIs.',
        },
        {
          label: 'ASSESSMENT',
          value: 'Benchmark & Schema Review',
          subtitle: 'Runtime profiling, memory audits, and query plan verification.',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on algorithmic & database labs',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-year-03',
      title: 'Architecture & Systems',
      shortSubtitle: 'Operating Systems & Databases',
      description:
        'Engineer concurrent operating system internals, network protocols, and fault-tolerant distributed storage.',
      coreOutcome:
        'Design concurrent, memory-safe Rust & C engines built to survive process restarts and network partitions.',
      portfolioMilestone: {
        value: 'Distributed Cluster Lab',
        subtitle: 'Containerized multi-node cluster tested under chaos failure drills.',
      },
      workflowNote: 'Linux profiling, containerized local clusters, and load benchmarking.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'OS & Distributed Systems',
          outcome: 'Concurrency, inter-process communication, and fault-tolerant distributed storage.',
          tags: ['Concurrency', 'IPC', 'Distributed Storage', 'Linux Kernel'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Database Internals & Networks',
          outcome: 'Query execution engines, network protocols, caching layers, and clustering.',
          tags: ['Query Engines', 'Protocols', 'Clustering', 'Caching'],
        },
      ],
      tools: [
        { id: 'rust', name: 'Rust', role: 'Systems Programming' },
        { id: 'c', name: 'C', role: 'OS Internals' },
        { id: 'docker', name: 'Docker', role: 'Containers' },
        { id: 'aws', name: 'AWS', role: 'Cloud Infra' },
        { id: 'redis', name: 'Redis', role: 'In-Memory Store' },
        { id: 'kubernetes', name: 'Kubernetes', role: 'Orchestration' },
        { id: 'nginx', name: 'Nginx', role: 'Reverse Proxy' },
        { id: 'anthropic', name: 'Claude AI', role: 'System Design' },
      ],
      deliverables: [
        {
          label: 'SHIPPED BUILD',
          value: 'Distributed Storage Engine',
          subtitle: 'Implement replicated key-value storage with consensus and fault recovery.',
        },
        {
          label: 'ASSESSMENT',
          value: 'System Architecture Review',
          subtitle: 'Load testing, failure injection, and architecture defense.',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Systems kernel & distributed cluster labs',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-year-04',
      title: 'Software Engineering',
      shortSubtitle: 'Computer Networks & Capstone',
      description:
        'Architect, secure, and deploy production-grade enterprise software and full-stack capstone systems.',
      coreOutcome:
        'Ship an end-to-end production system with Infrastructure as Code, CI/CD gates, and live telemetry alerts.',
      portfolioMilestone: {
        value: 'Live Production Capstone',
        subtitle: 'Hardened cloud deployment verified on uptime SLAs before industry leads.',
      },
      workflowNote: 'Terraform IaC modules, GitHub Actions CI/CD, and Prometheus metrics.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'Systems Engineering & Security',
          outcome: 'Enterprise architecture, application security, automated CI/CD, and observability.',
          tags: ['Enterprise Arch', 'Security', 'CI/CD', 'Monitoring'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Capstone & Production Ship',
          outcome: 'End-to-end production software product deployed and scaled for real-world users.',
          tags: ['Capstone', 'Production Deploy', 'DevOps', 'Scaling'],
        },
      ],
      tools: [
        { id: 'go', name: 'Go', role: 'Cloud Services' },
        { id: 'terraform', name: 'Terraform', role: 'Infra as Code' },
        { id: 'kubernetes', name: 'Kubernetes', role: 'Cluster Ops' },
        { id: 'githubactions', name: 'GitHub Actions', role: 'CI/CD Pipelines' },
        { id: 'docker', name: 'Docker', role: 'Deployment' },
        { id: 'prometheus', name: 'Prometheus', role: 'Observability' },
        { id: 'grafana', name: 'Grafana', role: 'Telemetry UI' },
        { id: 'cursor', name: 'Cursor', role: 'AI Engineering' },
      ],
      deliverables: [
        {
          label: 'SHIPPED BUILD',
          value: 'Production Capstone System',
          subtitle: 'Ship a multi-tenant, monitored production application with automated pipelines.',
        },
        {
          label: 'ASSESSMENT',
          value: 'Production Review & Code Ship',
          subtitle: 'Security audit, uptime SLA verification, and live demo ship.',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Production engineering & capstone studio',
        },
      ],
    },
  ],

  'btech-artificial-intelligence-data-science-aids': [
    {
      id: 'btech-artificial-intelligence-data-science-aids-year-01',
      title: 'Data Logic',
      shortSubtitle: 'Python, Matrices & SQL',
      description: 'Write programs to collect, clean, model, and explore real datasets.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Pythonic Computing & Matrices',
          outcome: 'Vectorized computing, linear algebra workflows, and reproducible notebooks.',
          tags: ['Python', 'NumPy', 'Linear Algebra', 'Git'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Data Wrangling & Relational SQL',
          outcome: 'Data cleaning pipelines, joins, aggregations, and schema modelling.',
          tags: ['Pandas', 'PostgreSQL', 'ETL Basics', 'Data Cleaning'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Automated ETL Notebook',
          subtitle: 'Reproducible pipeline cleaning real-world datasets',
        },
        {
          label: 'ASSESSMENT',
          value: 'Dataset Audit & Review',
          subtitle: 'Verified on data quality and SQL schema accuracy',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-artificial-intelligence-data-science-aids-year-02',
      title: 'Statistical AI',
      shortSubtitle: 'Inference & Classical ML',
      description: 'Summarise datasets and use statistical reasoning to investigate real questions.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Statistical Inference & Experimentation',
          outcome: 'Probability distributions, A/B testing, hypothesis validation, and regression.',
          tags: ['Hypothesis Testing', 'Probability', 'Bayesian', 'EDA'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'Classical ML & Feature Craft',
          outcome: 'Feature pipelines, ensemble trees, clustering, and evaluation metrics.',
          tags: ['Scikit-Learn', 'Feature Eng.', 'Clustering', 'Metrics'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Interactive BI Forecast App',
          subtitle: 'Live Streamlit & BI dashboard with trained models',
        },
        {
          label: 'ASSESSMENT',
          value: 'Model Metric Benchmark',
          subtitle: 'Scored on validation rigor and feature design',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-artificial-intelligence-data-science-aids-year-03',
      title: 'ML Systems',
      shortSubtitle: 'Deep Learning & Big Data',
      description: 'Explore how deep neural models learn from data and scale across cloud warehouses.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'Deep Neural Networks & NLP',
          outcome: 'CNNs, transformers, embeddings, and domain fine-tuning with PyTorch.',
          tags: ['PyTorch', 'Transformers', 'NLP', 'Embeddings'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Distributed Big Data & Warehouses',
          outcome: 'Large-scale streaming and batch pipelines across modern cloud data lakes.',
          tags: ['Apache Spark', 'Snowflake', 'Data Lakes', 'FastAPI'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Live NLP Inference Service',
          subtitle: 'Containerized transformer API backed by cloud data',
        },
        {
          label: 'ASSESSMENT',
          value: 'Pipeline Load Testing',
          subtitle: 'Audited on batch throughput and serving latency',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-artificial-intelligence-data-science-aids-year-04',
      title: 'AI Studio',
      shortSubtitle: 'MLOps & Decision Capstone',
      description: 'Communicate insights through visualisations and deploy production AI systems.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'MLOps, Drift & Experiment Tracking',
          outcome: 'Model registries, automated retraining workflows, and production monitoring.',
          tags: ['MLflow', 'Databricks', 'Feature Store', 'CI/CD'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Applied AI & Decision Capstone',
          outcome: 'Ship an end-to-end data product combining live telemetry, ML, and executive BI.',
          tags: ['Agents', 'Cloud Deploy', 'AI Ethics', 'Capstone'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'End-to-End AI Product',
          subtitle: 'Monitored AI application launched for real users',
        },
        {
          label: 'ASSESSMENT',
          value: 'Industry Panel Demo Day',
          subtitle: 'Presented live to AI engineering practitioners',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
  ],

  'be-computer-science-engineering-aiml': [
    {
      id: 'be-computer-science-engineering-aiml-year-01',
      title: 'Foundations',
      shortSubtitle: 'Python & Tensor Maths',
      description: 'Build confidence with programming, tensor mathematics, and computational thinking.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Computational Logic & Linear Algebra',
          outcome: 'Python engineering, matrix operations, and mathematical foundations for ML.',
          tags: ['Python', 'Linear Algebra', 'Git', 'Linux'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Structured Software & Calculus',
          outcome: 'Multivariable optimization, C++ basics, and interactive notebook tooling.',
          tags: ['Calculus', 'NumPy', 'C++', 'OOP'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Gradient Descent Visualizer',
          subtitle: 'Interactive matrix and optimization workbench',
        },
        {
          label: 'ASSESSMENT',
          value: 'Code & Math Walkthrough',
          subtitle: 'Verified through live algorithmic demonstrations',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-aiml-year-02',
      title: 'Algorithms',
      shortSubtitle: 'Search, Graphs & ML Pipelines',
      description: 'Choose data structures and analyse search, graph, and optimization algorithms.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Search, Graphs & Heuristic AI',
          outcome: 'Graph traversal, A* search, constraint satisfaction, and algorithm optimization.',
          tags: ['C++', 'Graphs', 'Heuristics', 'Optimization'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'Statistical Learning & Data Pipelines',
          outcome: 'Supervised models, cross-validation, and high-throughput SQL/Python pipelines.',
          tags: ['Scikit-Learn', 'Pandas', 'PostgreSQL', 'Validation'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Heuristic Pathfinding Engine',
          subtitle: 'C++ graph solver paired with SQL data pipelines',
        },
        {
          label: 'ASSESSMENT',
          value: 'Benchmark & Ablation Lab',
          subtitle: 'Evaluated on runtime bounds and model accuracy',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-aiml-year-03',
      title: 'Neural Nets',
      shortSubtitle: 'Vision & Foundation Models',
      description: 'Train deep learning architectures for computer vision and foundation models.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'Deep Architectures & Computer Vision',
          outcome: 'Backpropagation from scratch, CNNs, object detection, and real-time vision.',
          tags: ['PyTorch', 'OpenCV', 'TensorFlow', 'Vision'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Transformers & Foundation Models',
          outcome: 'Attention mechanisms, LoRA fine-tuning, retrieval augmentation, and GPU workflows.',
          tags: ['Hugging Face', 'Transformers', 'RAG', 'Docker'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Fine-Tuned Vision & LLM API',
          subtitle: 'GPU-packaged inference endpoint with RAG search',
        },
        {
          label: 'ASSESSMENT',
          value: 'Model Eval & Latency Audit',
          subtitle: 'Checked on benchmark scores and GPU throughput',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-aiml-year-04',
      title: 'Applied AI',
      shortSubtitle: 'Agents & Safety Capstone',
      description: 'Ship agentic AI applications with low-latency inference and safety safeguards.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'Agentic Systems & Low-Latency Inference',
          outcome: 'Tool-calling AI agents, eval harnesses, quantization, and cloud GPU serving.',
          tags: ['LangChain', 'Agents', 'Eval Suites', 'Quantization'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Responsible AI & Production Capstone',
          outcome: 'Launch a guarded, monitored AI application with safety benchmarks and live users.',
          tags: ['AI Safety', 'MLflow', 'Cloud Deploy', 'Demo Day'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Autonomous Agent Product',
          subtitle: 'Live guarded AI agent with eval harness',
        },
        {
          label: 'ASSESSMENT',
          value: 'Safety & Eval Defense',
          subtitle: 'Defended before AI researchers and engineering leads',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
  ],

  'be-computer-science-business-systems-csbs': [
    {
      id: 'be-computer-science-business-systems-csbs-year-01',
      title: 'Computing Core',
      shortSubtitle: 'Logic, Product & Web UI',
      description: 'Learn software engineering and product thinking tailored to business applications.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Software Logic & Problem Framing',
          outcome: 'Programming fundamentals paired with structured user and business problem discovery.',
          tags: ['Python', 'Git', 'Logic', 'User Needs'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Interactive Web & Design Systems',
          outcome: 'Modern web interfaces, component architecture, and rapid product prototyping.',
          tags: ['React', 'Figma', 'TypeScript', 'Prototyping'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Clickable SaaS Prototype',
          subtitle: 'Responsive React web interface and spec doc',
        },
        {
          label: 'ASSESSMENT',
          value: 'Product Pitch & Code Review',
          subtitle: 'Verified on usability and clean component code',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-business-systems-csbs-year-02',
      title: 'Info Systems',
      shortSubtitle: 'Enterprise Data & APIs',
      description: 'Explore how organisations capture, integrate, and manage information across workflows.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Enterprise Data & Information Systems',
          outcome: 'Relational database modelling, transactional integrity, and organizational workflows.',
          tags: ['PostgreSQL', 'Data Models', 'Transactions', 'ERP'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'Service Integration & API Contracts',
          outcome: 'Connecting payment, CRM, and internal services using documented REST APIs.',
          tags: ['Node.js', 'Postman', 'Swagger', 'Webhooks'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Multi-Role Workflow Portal',
          subtitle: 'Integrated business portal with documented APIs',
        },
        {
          label: 'ASSESSMENT',
          value: 'Schema & API Audit',
          subtitle: 'Verified on transactional safety and contracts',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-business-systems-csbs-year-03',
      title: 'Product Analytics',
      shortSubtitle: 'Telemetry & Cloud Ops',
      description: 'Use telemetry and cloud data models to guide business decisions and operations.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'Decision Intelligence & Telemetry',
          outcome: 'Product funnels, cohort analytics, and executive dashboards backed by clean SQL.',
          tags: ['Snowflake', 'Metabase', 'Pandas', 'Funnels'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Cloud Platforms & AI Operations',
          outcome: 'Deploying scalable business apps with automated AI copilots and cloud backends.',
          tags: ['AWS', 'Docker', 'AI Copilots', 'Firebase'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Executive Analytics Suite',
          subtitle: 'Live warehouse telemetry and forecasting app',
        },
        {
          label: 'ASSESSMENT',
          value: 'Case Study & KPI Review',
          subtitle: 'Evaluated on decision clarity and cloud uptime',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-business-systems-csbs-year-04',
      title: 'Enterprise Build',
      shortSubtitle: 'SaaS Architecture & Launch',
      description: 'Shape and ship a production technology solution around user needs and scale.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'Enterprise Architecture & Delivery',
          outcome: 'Designing resilient multi-tenant systems, SLAs, and release pipelines.',
          tags: ['Next.js', 'Multi-Tenant', 'CI/CD', 'SLAs'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Venture & Enterprise Capstone',
          outcome: 'Ship a customer-validated digital product with live metrics and go-to-market plan.',
          tags: ['Product Launch', 'Observability', 'Strategy', 'Demo Day'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Launched B2B/SaaS Venture',
          subtitle: 'Multi-tenant web product running in production',
        },
        {
          label: 'ASSESSMENT',
          value: 'Founder & Jury Pitch',
          subtitle: 'Defended before product and engineering leaders',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
  ],

  'btech-information-technology-it': [
    {
      id: 'btech-information-technology-it-year-01',
      title: 'App Basics',
      shortSubtitle: 'Scripting & Frontend Apps',
      description: 'Write programs and design responsive applications around everyday digital needs.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Application Logic & Shell Scripting',
          outcome: 'Python scripting, Linux navigation, and everyday automation workflows.',
          tags: ['Python', 'Linux', 'Bash', 'Git'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Modern Frontend & Component UI',
          outcome: 'Accessible web interfaces, responsive layouts, and interactive browser apps.',
          tags: ['React', 'Figma', 'Responsive UI', 'GitHub'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Responsive Web Utility',
          subtitle: 'Accessible browser app backed by shell tools',
        },
        {
          label: 'ASSESSMENT',
          value: 'Live App Walkthrough',
          subtitle: 'Verified through live UI and CLI demos',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-information-technology-it-year-02',
      title: 'Data & APIs',
      shortSubtitle: 'Databases & Full-Stack Auth',
      description: 'Explore how applications store, authenticate, and exchange data reliably.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Information Systems & SQL Design',
          outcome: 'Designing reliable relational and document databases for high-traffic apps.',
          tags: ['PostgreSQL', 'MongoDB', 'Indexing', 'Backups'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'Full-Stack APIs & Authentication',
          outcome: 'Building type-safe REST services, auth flows, and automated API test suites.',
          tags: ['TypeScript', 'Node.js', 'Postman', 'Auth'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Authenticated Web Portal',
          subtitle: 'Full-stack TypeScript app with SQL & NoSQL stores',
        },
        {
          label: 'ASSESSMENT',
          value: 'API Contract Verification',
          subtitle: 'Tested against automated auth and schema suites',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-information-technology-it-year-03',
      title: 'Cloud Security',
      shortSubtitle: 'Networks & Edge Infrastructure',
      description: 'Connect applications across resilient networks, reverse proxies, and cloud platforms.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'Connected Networks & Edge Routing',
          outcome: 'DNS, TLS, reverse proxies, load balancing, and packet-level troubleshooting.',
          tags: ['Nginx', 'Cloudflare', 'DNS/TLS', 'Networking'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Cloud Infrastructure & Containers',
          outcome: 'Containerized deployments, IAM policies, and resilient multi-region hosting.',
          tags: ['Docker', 'AWS', 'Azure', 'IAM'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Hardened Cloud Service',
          subtitle: 'TLS-secured reverse proxy and container deployment',
        },
        {
          label: 'ASSESSMENT',
          value: 'Network & Failover Drill',
          subtitle: 'Tested live for routing resilience and security',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'btech-information-technology-it-year-04',
      title: 'Platform Eng.',
      shortSubtitle: 'SRE, CI/CD & Capstone',
      description: 'Automate scalable cloud delivery, reliability engineering, and live observability.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'Platform Automation & SRE',
          outcome: 'Kubernetes clusters, CI/CD pipelines, Terraform modules, and incident response.',
          tags: ['Kubernetes', 'Terraform', 'Jenkins', 'SRE'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Connected Systems Capstone',
          outcome: 'Architect, automate, and monitor an enterprise-ready cloud application.',
          tags: ['Grafana', 'Observability', 'Zero-Downtime', 'Demo Day'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Zero-Downtime Cloud Stack',
          subtitle: 'Kubernetes & Terraform platform with live metrics',
        },
        {
          label: 'ASSESSMENT',
          value: 'SRE Game-Day & Demo',
          subtitle: 'Validated under live incident recovery drills',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
  ],

  'be-computer-science-engineering-cyber-security': [
    {
      id: 'be-computer-science-engineering-cyber-security-year-01',
      title: 'Core Code',
      shortSubtitle: 'Memory Safety & Linux',
      description: 'Understand how software behaves at memory and operating system level.',
      modules: [
        {
          semester: 'SEMESTER 01',
          title: 'Low-Level C & Memory Safety',
          outcome: 'Pointers, stack/heap internals, and understanding how software fails at memory level.',
          tags: ['C Language', 'Memory Model', 'Python', 'Git'],
        },
        {
          semester: 'SEMESTER 02',
          title: 'Linux Internals & Shell Automation',
          outcome: 'Permissions, process isolation, system logs, and defensive scripting.',
          tags: ['Linux', 'Bash', 'Permissions', 'Audit Logs'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Log Parser & Audit CLI',
          subtitle: 'Automated Linux permission & log inspection tool',
        },
        {
          label: 'ASSESSMENT',
          value: 'Binary & Memory Lab',
          subtitle: 'Evaluated on debugging stack/heap safety flaws',
        },
        {
          label: 'LAB HOURS',
          value: '220+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-cyber-security-year-02',
      title: 'Net Defense',
      shortSubtitle: 'Protocols & OS Hardening',
      description: 'Inspect network protocols, harden operating systems, and run isolated ranges.',
      modules: [
        {
          semester: 'SEMESTER 03',
          title: 'Packet Analysis & Protocol Security',
          outcome: 'Deep packet inspection, firewall rules, TLS handshakes, and DNS defense.',
          tags: ['Wireshark', 'TCP/IP', 'TLS/SSL', 'Firewalls'],
        },
        {
          semester: 'SEMESTER 04',
          title: 'OS Hardening & Lab Environments',
          outcome: 'Kernel hardening, isolated virtual ranges, and offensive/defensive baselines.',
          tags: ['Kali Linux', 'Kernel', 'Sandboxing', 'Access Control'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Hardened Network Perimeter',
          subtitle: 'Containerized range with TLS proxy and firewalling',
        },
        {
          label: 'ASSESSMENT',
          value: 'Blue-Team Capture Lab',
          subtitle: 'Scored on live packet forensics and containment',
        },
        {
          label: 'LAB HOURS',
          value: '240+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-cyber-security-year-03',
      title: 'AppSec',
      shortSubtitle: 'Crypto & Pen Testing',
      description: 'Study applied cryptography, threat modelling, and web penetration testing.',
      modules: [
        {
          semester: 'SEMESTER 05',
          title: 'Applied Cryptography & Zero Trust',
          outcome: 'Symmetric/asymmetric primitives, key management, JWT security, and identity.',
          tags: ['Cryptography', 'Zero Trust', 'Identity', 'PKI'],
        },
        {
          semester: 'SEMESTER 06',
          title: 'Web & API Penetration Testing',
          outcome: 'Identifying OWASP Top 10 flaws, intercepting traffic, and patching vulnerable APIs.',
          tags: ['OWASP', 'Burp Suite', 'API Security', 'Code Audit'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'Full AppSec Audit Report',
          subtitle: 'Exploit reproductions paired with code patches',
        },
        {
          label: 'ASSESSMENT',
          value: 'Red vs Blue Simulation',
          subtitle: 'Tested against OWASP API exploitation scenarios',
        },
        {
          label: 'LAB HOURS',
          value: '260+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
    {
      id: 'be-computer-science-engineering-cyber-security-year-04',
      title: 'SecOps Studio',
      shortSubtitle: 'DevSecOps & Incident Defense',
      description: 'Apply secure design, DevSecOps automation, and live incident response at scale.',
      modules: [
        {
          semester: 'SEMESTER 07',
          title: 'DevSecOps, SIEM & Threat Hunting',
          outcome: 'Automated security gates in CI/CD, Kubernetes policy enforcement, and live telemetry.',
          tags: ['DevSecOps', 'SIEM', 'Container Sec', 'Incident Ops'],
        },
        {
          semester: 'SEMESTER 08',
          title: 'Resilient Systems & Security Capstone',
          outcome: 'Architect, stress-test, and defend a production platform before an industry jury.',
          tags: ['Forensics', 'Risk Assessment', 'Compliance', 'Demo Day'],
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
        {
          label: 'SHIPPED BUILD',
          value: 'SOC-Monitored Platform',
          subtitle: 'Kubernetes & IaC stack with live SIEM alerts',
        },
        {
          label: 'ASSESSMENT',
          value: 'Live Incident Defense',
          subtitle: 'Defended before security architects and SOC leads',
        },
        {
          label: 'LAB HOURS',
          value: '280+ Lab Hours',
          subtitle: 'Hands-on studio & engineering hours',
        },
      ],
    },
  ],
};

export default function ProgramFourYearCurriculum({
  program,
}: {
  program: Program;
  applyHref?: string;
}) {
  const items =
    yearsByProgram[program.slug] ?? yearsByProgram['be-computer-science-engineering'];
  const programLabel = `${program.degree} ${program.title}`.toUpperCase();

  return <CurriculumCards items={items} programLabel={programLabel} />;
}
