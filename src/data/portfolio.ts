export type PublicationCategory = "all" | "ai-ml" | "iot-networks";

export interface Publication {
  id: string;
  title: string;
  publisher: string;
  year: string;
  category: Exclude<PublicationCategory, "all">;
  abstract: string;
  url?: string;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  metrics?: string;
  links?: {
    cli?: string;
    web?: string;
    source?: string;
  };
}

export interface SkillCategory {
  label: string;
  items: string[];
}

export const profile = {
  name: "Priyanshi Soni",
  tagline: "M.Tech Graduate in IT & AI/ML Researcher | Intern at ISRO",
  researchInterests:
    "Applied Machine Learning · Data-driven Decision Systems · AI for Societal Applications",
  bio: "Post-graduate researcher with a strong foundation in Applied Machine Learning, scalable backend engineering, and data-driven architectures. Transitioning from a top-tier Integrated M.Tech program at IIPS DAVV directly into cutting-edge space research — engineering oceanographic ML pipelines at ISRO while publishing 10+ peer-reviewed Springer papers in AI, IoT, and learning systems.",
  email: "sonipriyanshi.ps99@gmail.com",
  phone: "+91 9479819623",
  locations: ["Indore, India"],
  links: {
    github: "https://github.com/Ps1231",
    scholar:
      "https://scholar.google.com/citations?user=MmLrh-MAAAAJ&hl=en&oi=ao",
    linkedin: "https://www.linkedin.com/in/priyanshi-soni-246347224/",
    resume: "#",
  },
  badges: [
    "Integrated M.Tech @ IIPS DAVV",
    "10+ Springer Publications",
    "ISRO Research Intern",
    "Applied ML Researcher",
  ],
};

export const education = [
  {
    degree: "Integrated M.Tech in Information Technology",
    institution:
      "Institute of International Professional Studies (IIPS), Devi Ahilya University",
    period: "Jun 2021 – May 2026",
    cgpa: "8.9 / 10",
    highlight: "Thesis & project phase in AI/ML research · Indore, India",
  },
];

export const experience: Experience[] = [
  {
    id: "isro",
    organization: "Indian Space Research Organisation (ISRO)",
    role: "AI/ML Research Intern",
    period: "Feb 2026 – Present",
    tags: ["CNN-BiLSTM", "Random Forest", "Oceanography", "Python"],
    highlights: [
      "Engineered a CNN-BiLSTM + Random Forest model for Indian Ocean subsurface temperature reconstruction using 58K+ Argo profiles.",
      "Attained 0.706°C RMSE on 8.7K+ samples, improving baseline RF by 7.9% with correlation >0.95.",
      "Designed quality-control filters removing 13.6% of profiles and reducing 400m depth variance by 24.7%.",
    ],
  },
  {
    id: "layerfive",
    organization: "LayerFive",
    role: "Software Development Intern",
    period: "Jan 2025 – Present",
    tags: ["REST APIs", "Data Pipelines", "Node.js", "Meta · Google · Klaviyo"],
    highlights: [
      "Developed 10+ REST APIs supporting 1,000+ users in analytics systems.",
      "Integrated multi-source data pipelines from Meta, Google, and Klaviyo, processing 500K+ records for analytics and reporting.",
      "Boosted API performance by 30% through query optimization, caching, and connection pooling.",
    ],
  },
  {
    id: "techritzy",
    organization: "Techritzy Pvt. Ltd.",
    role: "Backend Developer Intern",
    period: "Mar 2024 – Sep 2024",
    tags: ["TensorFlow", "OpenCV", "Django DRF", "Celery", "GenAI"],
    highlights: [
      "Delivered AI applications using TensorFlow, Keras, OpenCV, and GenAI — 100% on-schedule project delivery.",
      "Implemented and maintained 10+ REST APIs using Django REST Framework, supporting 1,000+ user accounts.",
      "Processed 10,000+ records using automated pipelines, boosting backend scalability by 40% with Django Celery.",
    ],
  },
];

export const publications: Publication[] = [
  {
    id: "gpu-inference",
    title:
      "Secure and Energy Efficient Inference Optimisation for Consumer GPUs in Edge Computing Environments",
    publisher: "Springer · ICCCAI 2025",
    year: "2025",
    category: "ai-ml",
    abstract:
      "Addresses AI hardware accessibility challenges for researchers and edge systems by optimizing inference on consumer graphics cards (NVIDIA RTX 4060). Proposes efficiency improvements achieving 45% reduced power consumption, 20% faster execution, with <2.5% accuracy loss. Enables secure, local AI applications for real-time image recognition in smart home systems, eliminating data transmission to remote servers.",
  },
  {
    id: "academic-influencer",
    title:
      "Academic Influencer for eLearning Systems Sponsorship and Collaboration Platform",
    publisher: "Springer · ICCCAI 2025",
    year: "2025",
    category: "ai-ml",
    abstract:
      "Proposes a data-driven platform connecting universities, ed-tech firms, and publishers with academic influencers and experts. Facilitates three key scenarios: university course promotion, ed-tech partnership endorsement, and expert reviews of educational resources. Leverages influencer presence on social media platforms to enhance learning engagement and educational outreach.",
  },
  {
    id: "maali",
    title:
      "Maali: An Intelligent Gardening Companion for Plant Care Management",
    publisher: "Springer · ICCCAI 2025",
    year: "2025",
    category: "ai-ml",
    abstract:
      "Presents a smart gardening application designed for urban users to manage plant care effectively. Provides real-time alerts, personalized care schedules, and automated reminders for watering and fertilization. Built with Flask and Celery, supporting background task automation and scalability. Integrates IoT-ready architecture for future smart sensor integration and community-driven gardening support.",
  },
  {
    id: "fl-rl-es",
    title:
      "Comparative Analysis of Federated Learning, Reinforcement Learning, and Evolution Strategies",
    publisher: "Springer · C3AI 2025",
    year: "2025",
    category: "ai-ml",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-16791-0_14",
    abstract:
      "Evaluates and benchmarks advanced machine learning paradigms — DQN, A3C, DDQN, Evolution Strategies, and Federated Learning — across OpenAI Gym environments. Analyzes scalability, sample efficiency, and decentralized optimization capabilities to guide paradigm selection for distributed AI systems.",
  },
  {
    id: "tslcs",
    title:
      "An AI-Enabled Wearable System for Tactical Sign Language Recognition and Secure Data Transmission",
    publisher: "Springer · C3AI 2025",
    year: "2025",
    category: "ai-ml",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-16791-0_8",
    abstract:
      "Proposes a Tactical Sign Language Communication System (TSLCS) designed for stealth and combat environments. Uses deep learning and RNNs to interpret hand gestures and facial expressions under extreme conditions, integrating strong data encryption and secure transmission protocols for reliable field communication.",
  },
  {
    id: "water-mgmt",
    title:
      "Towards an IoT-Enabled Support System for Water Management Control, with a Focus on Storm, Drainage, and Sewage Systems",
    publisher: "Springer · C3AI 2024",
    year: "2024",
    category: "iot-networks",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-74443-3_11",
    abstract:
      "A systematic, data-driven framework integrating IoT sensing and data analytics for urban wastewater management and predictive drainage modeling. Addresses stormwater overflow, drainage capacity planning, and sewage system monitoring through real-time sensor networks and ML-driven forecasting.",
  },
  {
    id: "share-spell",
    title:
      "Share Spell: A Collaboration Platform with Learning Analytics for a Dynamic Online Learning Environment System",
    publisher: "Springer · C3AI 2024",
    year: "2024",
    category: "ai-ml",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-74443-3_5",
    abstract:
      "Proposes a role-based, moderated resource-sharing communication platform aligned with MOOC pedagogy. Integrates learning analytics to track collaboration patterns, optimize peer interactions, and provide instructors with actionable insights into student engagement and knowledge transfer.",
  },
  {
    id: "ict-tools",
    title: "ICT Tools for Online Learning Environments",
    publisher: "Springer · C3AI 2024",
    year: "2024",
    category: "ai-ml",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-74443-3_6",
    abstract:
      "Examines the role of Information and Communication Technology tools in enabling dynamic online learning environments. Evaluates digital platforms, collaboration frameworks, and pedagogical integrations that enhance remote education delivery and student engagement at scale.",
  },
  {
    id: "cyber-attacks",
    title: "Cyber Attacks and Data Breach Trends",
    publisher: "Springer · C3AI 2024",
    year: "2024",
    category: "iot-networks",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=MmLrh-MAAAAJ&citation_for_view=MmLrh-MAAAAJ:2osOgNQ5qMEC",
    abstract:
      "Analyzes emerging patterns in cyber attacks and data breach incidents across industries. Presents a data-driven survey of threat vectors, vulnerability trends, and defensive strategies to inform organizational security posture and incident response planning.",
  },
];

export const publicationFilters: { id: PublicationCategory; label: string }[] =
  [
    { id: "all", label: "All" },
    { id: "ai-ml", label: "AI/ML & Data Science" },
    { id: "iot-networks", label: "IoT & Networks" },
  ];

export const projects: Project[] = [
  {
    id: "fedrlbench",
    name: "FedRLBench",
    subtitle: "RL, ES & Federated Learning Benchmarking",
    description:
      "A comparative benchmarking framework evaluating reinforcement learning, evolution strategies, and federated learning paradigms across OpenAI Gym environments.",
    highlights: [
      "Benchmarked DQN, A3C, DDQN, Evolution Strategies, and Federated Learning across multiple Gym environments.",
      "Evaluated 5 reinforcement and federated learning approaches to analyze scalability, sample efficiency, and decentralized optimization.",
      "Published as peer-reviewed Springer research comparing advanced ML paradigms for distributed and autonomous systems.",
    ],
    tags: [
      "Python",
      "OpenAI Gym",
      "DQN",
      "A3C",
      "DDQN",
      "Federated Learning",
      "Evolution Strategies",
    ],
    metrics: "5 ML paradigms benchmarked across multiple Gym environments",
  },
  {
    id: "dbgenie",
    name: "DBGenie",
    subtitle: "AI-Based Data Genesis System",
    description:
      "A comprehensive data generation and database management system featuring both web and CLI versions, automating schema-aware synthetic dataset creation at scale.",
    highlights: [
      "Built web and CLI interfaces reducing database setup time by 50% through automated schema population.",
      "Utilized YAML configuration files to define database schemas and tables for seamless, reproducible data generation.",
      "Orchestrated creation of a diverse 100GB+ dataset using Python scripting and data synthesis — powering a fraud detection model now utilized by 15+ analysts.",
    ],
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Flask",
      "SQL",
      "Eden AI API",
      "YAML",
      "Python",
    ],
    metrics: "100GB+ datasets · 50% faster setup · 15+ analyst users",
    links: { cli: "#", web: "#" },
  },
  {
    id: "voice-vibe",
    name: "VoiceVibe AI",
    subtitle: "Emotional Wellness Platform",
    description:
      "An AI-driven emotional wellness platform featuring voice-to-text journaling, multi-model sentiment analysis, encrypted storage, and personalized character bots.",
    highlights: [
      "Engineered voice-to-text journaling with sentiment analysis and encrypted data storage for user privacy.",
      "Trained and optimized classifiers using BERT, SVM, CNN, Naive Bayes, and Random Forest — achieving 95% accuracy.",
      "Integrated AI-driven insights and character bots for personalized emotional support, serving 500+ active users.",
    ],
    tags: [
      "Flask",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "MongoDB",
      "OAuth",
      "BERT",
      "Sentiment Analysis",
    ],
    metrics: "95% classification accuracy · 500+ active users",
    links: { source: "#" },
  },
  {
    id: "sharespell",
    name: "ShareSpell",
    subtitle: "Resource Sharing Platform",
    description:
      "A full-stack resource-sharing platform with role-based moderation, tag-based discoverability, and a comprehensive admin dashboard for community management.",
    highlights: [
      "Launched a platform supporting 1,000+ posts, comments, likes, and user profiles with full CRUD operations.",
      "Implemented tag-based categorization, increasing content discoverability and user engagement by 25%.",
      "Built an admin dashboard to manage privileges, block users, moderate content, and review 200+ reported posts.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Flask", "MySQL", "AWS"],
    metrics: "1,000+ users · 25% improved discoverability · 200+ moderated reports",
    links: { source: "#" },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    items: ["Python", "C++", "Bash"],
  },
  {
    label: "ML / AI",
    items: [
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "BERT",
      "Reinforcement Learning",
      "NLP",
    ],
  },
  {
    label: "Frameworks",
    items: ["Flask", "Django", "Django REST Framework", "Node.js"],
  },
  {
    label: "Data & Databases",
    items: [
      "MySQL",
      "MongoDB",
      "SQL",
      "Feature Engineering",
      "Data Pipelines",
      "Web Scraping",
    ],
  },
  {
    label: "Cloud & Tools",
    items: ["AWS", "Git", "Linux", "VSCode", "Docker", "REST APIs"],
  },
  {
    label: "Concepts",
    items: [
      "Machine Learning",
      "Optimization",
      "Sentiment Analysis",
      "Data Modeling",
    ],
  },
];

export const awards = [
  {
    title: "10+ Springer Papers",
    org: "Published Researcher",
    description:
      "Peer-reviewed publications in AI/ML, IoT systems, learning analytics, and cybersecurity at C3AI International Conference.",
  },
  {
    title: "GATE 2025 & UGC-NET 2024",
    org: "National Qualification",
    description:
      "Qualified both GATE 2025 and UGC-NET 2024 in Computer Science — eligible for PhD admissions and Assistant Professor roles.",
  },
  {
    title: "Top 10 Rank",
    org: "MCTE Project Exhibition",
    description:
      "Ranked among top performers at Military College of Telecommunication Engineering project exhibition.",
  },
  {
    title: "Consolation Prize",
    org: "Inter-College Competition",
    description:
      "Won consolation prize among 2,000+ participants in a national inter-college technical competition.",
  },
  {
    title: "36-Hour Hackathons",
    org: "Prayatn · Jugaad Hacks",
    description:
      "Participated in intensive hackathon events, building rapid prototypes under competitive time constraints.",
  },
  {
    title: "R&D Lead",
    org: "Google Developer Student Group (GDG)",
    description:
      "Led AI/ML initiatives and organized 10+ technical workshops, hackathons, and community events for 300+ students.",
  },
];

export const leadership = [
  {
    role: "R&D Lead",
    organization: "Google Developer Student Group (GDG), IIPS",
    period: "2024",
    description:
      "Led AI/ML initiatives and organized 10+ technical workshops, hackathons, and community events for 300+ students.",
  },
  {
    role: "Core Member",
    organization: "IIPS-CoMET International Conference",
    period: "2025",
    description:
      "Organized and conducted a university-level Sustainable Development quiz involving 100+ participants as part of the IIPS-CoMET International Conference.",
  },
  {
    role: "Member",
    organization: "AWS Cloud Club IIPS",
    period: "2024",
    description:
      "Developed cloud-based ML workflows using AWS services, exploring scalable model deployment and data processing pipelines.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
