export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  category: 'frontend' | 'ecommerce' | 'qa' | 'it';
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  domain: string;
  url: string;
  year: string;
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNotes: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface RoomStation {
  id: 'monitors' | 'qa-rig' | 'security-lab' | 'keyboard' | 'bookshelf';
  label: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  bullets: string[];
  linkedSectionId: string;
  linkedSectionLabel: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
}

export const PROFILE = {
  name: 'Armond Koloshi',
  headline: 'Software Developer | Frontend & QA',
  phone: '068 293 4694',
  phoneHref: 'tel:+355682934694',
  email: 'armondkoloshi93@gmail.com',
  linkedinDisplay: 'linkedin.com/in/armond-koloshi-707515351',
  linkedinUrl: 'https://www.linkedin.com/in/armond-koloshi-707515351',
  githubDisplay: 'github.com/armondkoloshi93',
  githubUrl: 'https://github.com/armondkoloshi93',
  location: 'Lanabregas, Tirana, Albania',
  coordinates: '',
  summary:
    'Software Developer with hands-on experience in website development, e-commerce configuration, software testing, IT support, and Oracle Responsys email campaign development. Familiar with frontend and backend web technologies, database management, Odoo, SQL, and responsive interface development. Currently pursuing a Master’s degree in Computer Engineering with a Cybersecurity profile.',
  languages: [
    { name: 'Albanian', level: 'Advanced' },
    { name: 'English', level: 'Advanced' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vectura-mid',
    role: 'Frontend Developer – Oracle Responsys',
    company: 'Vectura Solutions',
    period: '09/2026 – 12/2026',
    category: 'frontend',
    highlights: [
      'Create, develop, test, and deploy email marketing campaigns using Oracle Responsys.',
      'Build responsive HTML/CSS email templates and personalized dynamic content using RPL.',
      'Write SQL queries, manage customer data, and create targeted audience segments.',
      'Build automated customer journeys, run A/B tests, and analyze campaign performance.',
    ],
    tags: ['Oracle Responsys', 'HTML/CSS', 'RPL', 'SQL', 'A/B Testing'],
  },
  {
    id: 'vectura-junior',
    role: 'Frontend Developer – Oracle Responsys',
    company: 'Vectura Solutions',
    period: '06/2026 – 08/2026',
    category: 'frontend',
    highlights: [
      'Develop responsive email templates using HTML and CSS fundamentals.',
      'Work with CRM concepts, marketing automation workflows, and campaign processes.',
      'Apply foundational SQL and data-management knowledge to customer data organization.',
      'Support email marketing personalization, audience targeting, and customer engagement.',
    ],
    tags: ['HTML/CSS', 'CRM Workflows', 'SQL', 'Personalization'],
  },
  {
    id: 'datech-dev',
    role: 'Website Developer & E-Commerce Configurator',
    company: 'Datech Sh.P.K',
    period: '09/2025 – 05/2026',
    category: 'ecommerce',
    highlights: [
      'Developed and maintained e-commerce websites and web solutions.',
      'Configured frontend and backend functionality for online platforms.',
      'Managed and customized Odoo databases and business modules.',
      'Worked to improve website performance, usability, and system integrations.',
    ],
    tags: ['Odoo', 'E-Commerce', 'Frontend/Backend', 'System Integrations'],
  },
  {
    id: 'datech-intern',
    role: 'IT Intern',
    company: 'Datech Sh.P.K',
    period: '06/2025 – 08/2025',
    category: 'ecommerce',
    highlights: [
      'Assisted with website development, system configuration, and frontend/backend implementation.',
      'Supported Odoo database management, customization, troubleshooting, and technical support.',
    ],
    tags: ['Odoo', 'Web Development', 'Troubleshooting'],
  },
  {
    id: 'test-io',
    role: 'Website & Software Tester',
    company: 'Test IO',
    period: '04/2025 – Present',
    location: 'Tirana',
    category: 'qa',
    highlights: [
      'Perform manual and exploratory testing across web and mobile applications.',
      'Identify, document, and report bugs using issue-tracking tools.',
      'Check usability, edge cases, and functional behavior while managing test cycles and deadlines.',
    ],
    tags: ['Manual QA', 'Exploratory Testing', 'Mobile & Web', 'Bug Reporting'],
  },
  {
    id: 'fshf-it',
    role: 'IT Specialist',
    company: 'Albanian Football Federation',
    period: '10/2024 – 01/2025',
    location: 'Tirana',
    category: 'it',
    highlights: [
      'Supported critical IT infrastructure during tournaments and major events.',
      'Worked with network security, data management, and live system monitoring.',
      'Resolved technical issues and collaborated with departments to maintain smooth operations.',
    ],
    tags: ['IT Infrastructure', 'Network Security', 'Live Monitoring'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uet-msc',
    degree: 'Master’s Degree – Computer Engineering (Cybersecurity Profile)',
    institution: 'European University of Tirana',
    period: '10/2025 – Present',
    status: 'In Progress',
    highlights: [
      'Studies include network security, ethical hacking, vulnerability assessment, cyber risk management, and data protection.',
      'Additional areas: secure software development, digital forensics, incident response, cryptography, and cyber-threat monitoring.',
    ],
  },
  {
    id: 'uet-bsc',
    degree: 'Bachelor’s Degree – IT (Software Developer)',
    institution: 'European University of Tirana',
    period: '10/2022 – 07/2025',
    status: 'Completed',
    highlights: [
      'Coursework covered software development, databases, computer networks, information-system security, and graphical user-interface design.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'metapool',
    title: 'React Website Development',
    client: 'Metapool Group',
    domain: 'metapoolgroup.com',
    url: 'https://metapoolgroup.com',
    year: 'Web Platform',
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    summary:
      'Responsive corporate website engineered for a swimming-pool construction company using React.js, structured around reusable components and clear service presentation.',
    highlights: [
      'Designed and developed a responsive website for a swimming-pool construction company using React.js.',
      'Created reusable UI components and user-friendly layouts for company services, projects, and information.',
      'Optimized responsive presentation across desktop, tablet, and mobile devices, with attention to UI/UX and performance.',
    ],
    architectureNotes: [
      'Modular React component hierarchy separating service catalogs, project showcases, and navigation.',
      'Breakpoint-tuned layout grid preserving visual clarity across desktop, tablet, and mobile viewports.',
    ],
  },
  {
    id: 'oakfield',
    title: 'Full-Stack Website Development – Construction Company',
    client: 'Oakfield London',
    domain: 'oakfieldlondon.co.uk',
    url: 'https://oakfieldlondon.co.uk',
    year: 'Full-Stack Web App',
    stack: ['JavaScript', 'Node.js', 'Express', 'Database', 'Admin Auth'],
    summary:
      'Dynamic full-stack web platform backed by a project database and a protected admin dashboard for uploading and managing construction projects and media.',
    highlights: [
      'Designed and developed a dynamic website with a database for construction projects and website content.',
      'Built a secure admin dashboard with login functionality and project-management features.',
      'Enabled administrators to upload projects and images through the admin panel, with content displayed dynamically from the database.',
    ],
    architectureNotes: [
      'Authenticated admin dashboard gating project creation, image upload, and content updates.',
      'Database-driven portfolio rendering ensuring immediate synchronization between admin edits and public pages.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & Email Engineering',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Responsive UI/UX',
      'Reusable UI Components',
      'Responsive Email Templates',
      'RPL (Responsys Personalization)',
    ],
  },
  {
    category: 'Backend & Programming',
    items: [
      'Node.js',
      'Express',
      'Python',
      'Java',
      'C#',
      'C++',
      'REST API',
      'Admin Auth & Dashboards',
    ],
  },
  {
    category: 'Databases & Data',
    items: [
      'SQL',
      'PostgreSQL',
      'MongoDB',
      'Database Management',
      'Audience Segmentation Queries',
      'Dynamic Content & Media Storage',
    ],
  },
  {
    category: 'E-Commerce, CRM & Platforms',
    items: [
      'Odoo ERP & Business Modules',
      'Odoo Database Customization',
      'Oracle Responsys',
      'Customer Journey Automation',
      'A/B Testing & Campaign Analytics',
      'CRM Workflows',
      'Git & GitHub',
    ],
  },
  {
    category: 'Software Testing & QA',
    items: [
      'Manual Testing',
      'Exploratory Testing',
      'Web & Mobile Testing',
      'Bug Reporting & Issue Tracking',
      'Usability & Edge-Case Testing',
      'Test Cycle Management',
    ],
  },
  {
    category: 'Cybersecurity & IT Operations',
    items: [
      'Network Administration',
      'Network Security',
      'Live System Monitoring',
      'Vulnerability Assessment',
      'Ethical Hacking',
      'Incident Response & Forensics',
      'Cryptography',
      'Secure Software Development',
      'Microsoft Office & Gmail',
    ],
  },
];

export const ROOM_STATIONS: RoomStation[] = [
  {
    id: 'monitors',
    label: 'Dual Monitors',
    shortTitle: 'Frontend & Campaign Workstation',
    subtitle: 'React.js • Oracle Responsys • RPL • SQL',
    description:
      'Primary ultrawide display running React component code alongside a vertical portrait display configured for responsive HTML/CSS email templates, RPL personalization, and SQL audience queries.',
    bullets: [
      'Vectura Solutions: Oracle Responsys campaigns, RPL dynamic content, SQL segmentation & A/B testing.',
      'Metapool Group & Oakfield London: Responsive React interfaces and database-driven web builds.',
    ],
    linkedSectionId: 'projects',
    linkedSectionLabel: 'Jump to Projects',
    cameraPos: [0.4, 2.05, 1.85],
    targetPos: [-0.1, 1.48, -1.15],
  },
  {
    id: 'qa-rig',
    label: 'QA Test Rig',
    shortTitle: 'Cross-Device Testing Stand',
    subtitle: 'Test IO • Exploratory & Functional QA',
    description:
      'Dedicated tablet and smartphone test stand used for manual and exploratory testing across web and mobile builds, validating edge cases, responsiveness, and bug reproduction steps.',
    bullets: [
      'Test IO (04/2025 – Present): Exploratory and functional testing across web and mobile applications.',
      'Clear issue documentation, usability verification, and structured test-cycle execution.',
    ],
    linkedSectionId: 'experience',
    linkedSectionLabel: 'Jump to Experience',
    cameraPos: [2.1, 1.85, 1.35],
    targetPos: [1.05, 1.05, -0.55],
  },
  {
    id: 'security-lab',
    label: 'Security & Net Lab',
    shortTitle: 'Cybersecurity & IT Infrastructure',
    subtitle: 'UET Master’s • Albanian Football Federation',
    description:
      'Secondary Linux/terminal workstation paired with a compact network switch and router shelf—representing network security coursework, live system monitoring, and tournament IT support.',
    bullets: [
      'European University of Tirana: MSc in Computer Engineering (Cybersecurity Profile).',
      'Albanian Football Federation: Tournament IT infrastructure, network security & live monitoring.',
    ],
    linkedSectionId: 'education',
    linkedSectionLabel: 'Jump to Education',
    cameraPos: [-2.2, 2.05, 1.45],
    targetPos: [-1.45, 1.15, -0.25],
  },
  {
    id: 'keyboard',
    label: 'Mechanical Desk',
    shortTitle: 'Core Engineering Stack',
    subtitle: 'JavaScript • Node.js • Odoo • PostgreSQL / MongoDB',
    description:
      'Tactile custom keyboard and workbench where frontend UI meets backend APIs, Odoo business module customization, and relational/document database schemas.',
    bullets: [
      'Datech Sh.P.K: E-commerce configuration, Odoo database customization, and web integrations.',
      'Full-stack toolbelt spanning React, Node.js/Express, Python, C#, C++, Java, MongoDB & PostgreSQL.',
    ],
    linkedSectionId: 'skills',
    linkedSectionLabel: 'Jump to Skills',
    cameraPos: [0.2, 1.9, 1.45],
    targetPos: [-0.05, 0.85, -0.62],
  },
  {
    id: 'bookshelf',
    label: 'Reference Shelf',
    shortTitle: 'Academic & Systems Library',
    subtitle: 'Tirana, Albania • BSc IT + MSc Cybersecurity',
    description:
      'Wall-mounted bookshelf and studio pinboard housing systems engineering, database, cryptography, and GUI design references alongside local Tirana coordinates.',
    bullets: [
      'BSc in IT (Software Developer) & ongoing MSc in Computer Engineering (Cybersecurity Profile).',
      'Fluent in Albanian (Advanced) and English (Advanced).',
    ],
    linkedSectionId: 'education',
    linkedSectionLabel: 'View Academic Background',
    cameraPos: [-0.9, 2.55, 2.1],
    targetPos: [-1.85, 1.75, -1.45],
  },
];
