import profilePortrait from '../assets/profile/portrait.jpeg';

// Centralized portfolio configuration.
// Replace placeholder asset imports or URLs here to update the site.

export const personalInfo = {
  fullName: 'Uday Karthik Goshika',
  shortName: 'Uday Karthik',
  identity: 'AI/ML Engineer',
  headline: 'AI/ML Engineer | Python Developer | Building Intelligent Applications',
  tagline: "Engineering Intelligence. Building What's Next.",
  supportingStatement:
    'Exploring the intersection of Artificial Intelligence, Machine Learning, and Software Engineering to build meaningful real-world solutions.',
  heroDescription:
    "I'm an Artificial Intelligence and Machine Learning student passionate about building intelligent applications, exploring modern AI technologies, and transforming ideas into practical solutions.",
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  email: 'udaykarthik.156@gmail.com',
  github: 'https://github.com/udaykarthik05',
  linkedin: 'https://www.linkedin.com/in/uday-karthik-goshika-22270b340',
  profilePhoto: {
    src: profilePortrait,
    alt: 'Uday Karthik Goshika — AI/ML Engineer',
    replacePath: 'src/assets/profile/portrait.jpeg',
    caption: 'Uday Karthik Goshika — Hyderabad, India',
  },
  // To activate your resume: place your PDF in public/resume.pdf and set `available: true` and `url: '/resume.pdf'`.
  resume: {
    available: false,
    url: null,
    statusLabel: 'In Preparation',
    note: 'Resume is currently being updated with recent AI/ML projects. Ready to activate once finalized.',
  },
};

export const navigationLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  heading: 'A Little About Me',
  paragraphs: [
    'I am pursuing a B.Tech in Artificial Intelligence and Machine Learning at Sri Indu College of Engineering & Technology (Expected Graduation: 2028) in Hyderabad, India. My focus lies in understanding how foundational machine learning concepts connect with reliable software engineering to create applications people can actually use.',
    'On the engineering side, I build full-stack web applications using Python, FastAPI, SQL databases, and React. Working across both backend APIs and frontend interfaces has helped me understand data modeling, RESTful architecture, authentication flows, and how AI capabilities integrate cleanly into structured software.',
    'Beyond traditional software development, I am actively building my foundation in Machine Learning, Deep Learning, Natural Language Processing, vector embeddings, Retrieval-Augmented Generation (RAG), and Agentic AI workflows—motivated by the challenge of turning complex technical ideas into practical tools that solve real-world problems.',
  ],
  infoPanel: [
    { label: 'Education', value: 'B.Tech AI & ML' },
    { label: 'Location', value: 'Hyderabad, India' },
    { label: 'Primary Focus', value: 'Artificial Intelligence & Machine Learning' },
    { label: 'Development Focus', value: 'Python & AI Applications' },
  ],
};

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    items: ['Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'React'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['FastAPI', 'REST APIs', 'SQLAlchemy'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'SQLite', 'pgvector'],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Vector Embeddings',
      'Retrieval-Augmented Generation',
      'Agentic AI',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Swagger'],
  },
];

export const projectsData = [
  {
    id: 'freelancer-invoice-generator',
    number: '01',
    title: 'Freelancer Invoice Generator',
    status: 'In Development',
    problemStatement:
      'Freelancers often rely on manual spreadsheets or fragmented templates to prepare, organize, and retrieve client invoices.',
    description:
      'A web application designed to help freelancers generate structured invoices and download clean PDF documents. The project also explores semantic search over invoice records using vector embeddings and pgvector.',
    highlights: [
      'Invoice generation',
      'PDF downloading',
      'Backend API development',
      'Database integration',
      'Vector embeddings and semantic search exploration',
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'pgvector'],
    repoUrl: null,
    repoPlaceholderNote: 'Repository URL can be connected in src/data/portfolio.js',
    liveUrl: null,
    screenshot: {
      src: null,
      alt: 'Freelancer Invoice Generator application screenshot placeholder',
      replacePath: 'src/assets/projects/invoice-generator.png',
      caption: 'Case Study 01 — Invoice builder, PDF export & pgvector search',
    },
  },
  {
    id: 'movie-recommendation-system',
    number: '02',
    title: 'Movie Recommendation System',
    status: 'Core Build Complete',
    problemStatement:
      'Finding relevant movies across large catalogs is slow without personalized discovery and clean user-facing filtering.',
    description:
      'A full-stack movie recommendation web application that helps users discover movies through recommendation logic, user authentication, and interactive browsing.',
    highlights: [
      'User authentication',
      'Movie discovery',
      'Recommendation functionality',
      'Frontend and backend integration',
    ],
    stack: ['Python', 'FastAPI', 'React', 'SQLite / PostgreSQL'],
    repoUrl: null,
    repoPlaceholderNote: 'Repository URL can be connected in src/data/portfolio.js',
    liveUrl: null,
    screenshot: {
      src: null,
      alt: 'Movie Recommendation System application screenshot placeholder',
      replacePath: 'src/assets/projects/movie-recommender.png',
      caption: 'Case Study 02 — Recommendation feed & authenticated discovery',
    },
  },
  {
    id: 'ai-incident-response-agent',
    number: '03',
    title: 'AI Incident Response Agent',
    status: 'Hackathon Prototype',
    problemStatement:
      'Incident triage and root-cause investigation often lose valuable context across sessions and require repetitive manual correlation.',
    description:
      'An agentic AI project developed in the Hack Hyderabad 3.0 context, exploring intelligent incident response, long-term memory cycles, and AI-assisted cybersecurity and operational workflows.',
    highlights: [
      'AI agents',
      'Intelligent workflows',
      'Incident response automation concepts',
      'Practical exploration of agentic AI',
    ],
    stack: ['Python', 'Agentic AI', 'Memory Architecture', 'FastAPI', 'Workflow Automation'],
    repoUrl: 'https://github.com/udaykarthik05/Hindsight-Powered-incident-Response-Agent',
    repoLabel: 'github.com/udaykarthik05/Hindsight-Powered-incident-Response-Agent',
    liveUrl: null,
    screenshot: {
      src: null,
      alt: 'AI Incident Response Agent workflow screenshot placeholder',
      replacePath: 'src/assets/projects/incident-response-agent.png',
      caption: 'Case Study 03 — Hindsight memory & incident triage workflow',
    },
  },
];

export const journeyData = [
  {
    id: 'cyber-smart-ai',
    index: '01',
    title: 'Cyber Smart AI Internship',
    organization: 'NIIT Foundation',
    type: 'Internship Program',
    description:
      'Participated in the Cyber Smart AI internship and completed the program, receiving a completion certificate.',
    hasCertificatePlaceholder: true,
    certificate: {
      src: null,
      title: 'Cyber Smart AI Internship Certificate',
      issuer: 'NIIT Foundation',
      replacePath: 'src/assets/certificates/cyber-smart-ai.png',
    },
  },
  {
    id: 'ai-club',
    index: '02',
    title: 'AI Club — Technical Team',
    organization: 'Sri Indu College of Engineering & Technology',
    type: 'Technical Involvement',
    description:
      'Involved in technical activities and student-focused technology initiatives through the college AI Club.',
    hasCertificatePlaceholder: false,
  },
  {
    id: 'hack-hyderabad',
    index: '03',
    title: 'Hack Hyderabad 3.0',
    organization: 'Hackathon',
    type: 'Hackathon Build',
    description:
      'Worked on an AI Incident Response Agent project in a hackathon environment, exploring agentic workflows and incident response automation.',
    hasCertificatePlaceholder: false,
  },
];

export const educationData = {
  degree: 'B.Tech — Artificial Intelligence and Machine Learning',
  institution: 'Sri Indu College of Engineering & Technology',
  expectedGraduation: 'Expected Graduation: 2028',
  location: 'Hyderabad, Telangana, India',
};

export const certificationsData = [
  {
    id: 'cert-cyber-smart-ai',
    title: 'Cyber Smart AI Internship Certificate',
    issuer: 'NIIT Foundation',
    status: 'Completed — Certificate Asset Slot Ready',
    imageSrc: null,
    replacePath: 'src/assets/certificates/cyber-smart-ai.png',
  },
];

export const exploringTopics = [
  {
    title: 'Machine Learning Algorithms',
    category: 'Foundations',
    summary: 'Supervised and unsupervised modeling, feature representation, and evaluation discipline.',
  },
  {
    title: 'Deep Learning Architectures',
    category: 'Neural Networks',
    summary: 'Neural network mechanics, representation learning, and modern sequence architectures.',
  },
  {
    title: 'Natural Language Processing',
    category: 'Language AI',
    summary: 'Text processing, semantic similarity, tokenization, and language understanding pipelines.',
  },
  {
    title: 'Retrieval-Augmented Generation',
    category: 'Applied AI',
    summary: 'Grounding LLM outputs in retrieved domain context for accurate, verifiable responses.',
  },
  {
    title: 'Vector Databases',
    category: 'Data & Retrieval',
    summary: 'Indexing and querying high-dimensional embeddings with tools such as pgvector.',
  },
  {
    title: 'AI Agents and Agentic Workflows',
    category: 'Autonomy',
    summary: 'Tool-using agents, structured reasoning steps, memory retention, and workflow orchestration.',
  },
  {
    title: 'MLOps',
    category: 'Engineering',
    summary: 'Reproducible experimentation, model versioning, monitoring, and lifecycle practices.',
  },
  {
    title: 'AI Application Deployment',
    category: 'Production',
    summary: 'Serving FastAPI backends and intelligent services reliably for real-world users.',
  },
];
