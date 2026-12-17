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
    'Software Developer with practical experience in website and e-commerce development, frontend and backend implementation, software testing, IT infrastructure support, and Oracle Responsys campaign development. Experienced with responsive web interfaces, Odoo configuration, databases, SQL, and quality assurance. Currently pursuing a Master’s degree in Computer Engineering with a Cybersecurity profile.',
  languages: [
    { name: 'Albanian', level: 'Advanced' },
    { name: 'English', level: 'Advanced' },
  ],
  additionalInfo: [
    { label: 'Driving License', value: 'Category B' },
    {
      label: 'Availability',
      value: 'Available for business travel (if applicable)',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vectura-responsys',
    role: 'CRM & Marketing Automation Specialist',
    company: 'Vectura Solutions',
    period: '01/06/2026 – 01/01/2027',
    location: 'Tirana, Albania',
    category: 'frontend',
    highlights: [
      'Email Marketing & Campaign Management: Experience developing, testing, and deploying email marketing campaigns using Oracle Responsys.',
      'HTML/CSS & Responsive Email Development: Ability to create and customize responsive email templates using HTML and CSS.',
      'Dynamic Content & Personalization: Experience implementing personalized email content using Responsys Personalization Language (RPL).',
      'SQL & Audience Segmentation: Ability to write SQL queries, manage customer databases, and create targeted audience segments.',
      'Marketing Automation: Knowledge of building automated customer journeys and managing campaign workflows.',
      'Campaign Optimization & A/B Testing: Experience conducting A/B tests, monitoring campaign performance, and analyzing engagement metrics.',
      'CRM & Customer Data Management: Understanding of CRM systems, customer data organization, and data-driven marketing strategies.',
    ],
    tags: [
      'Oracle Responsys',
      'HTML/CSS',
      'RPL',
      'SQL',
      'Marketing Automation',
      'A/B Testing',
      'CRM',
    ],
  },
  {
    id: 'test-io',
    role: 'Website & Software Tester',
    company: 'Test IO',
    period: '04/2025 – 12/2026',
    location: 'Tirana',
    category: 'qa',
    highlights: [
      'Software Testing – Gained hands-on experience in manual and exploratory testing across web and mobile applications.',
      'Bug Reporting – Learned to identify, document, and report software bugs clearly and effectively using issue-tracking tools.',
      'Attention to Detail – Developed a keen eye for finding usability issues, edge cases, and functional errors in applications.',
      'Time Management – Improved the ability to manage multiple test cycles and meet strict deadlines independently.',
      'Quality Assurance Mindset – Developed a strong understanding of what makes a product reliable, user-friendly, and production-ready.',
    ],
    tags: [
      'Manual Testing',
      'Exploratory Testing',
      'Web & Mobile',
      'Bug Reporting',
      'Usability Testing',
    ],
  },
  {
    id: 'datech-ecommerce',
    role: 'Website Developer & E-Commerce Configurator',
    company: 'Datech Sh.P.K',
    period: '06/2025 – 05/2026',
    category: 'ecommerce',
    highlights: [
      'Developed and maintained e-commerce websites and web solutions.',
      'Configured frontend and backend functionalities for online platforms.',
      'Managed and customized Odoo databases and business modules.',
      'Worked to optimize website performance, usability, and system integrations.',
      'Collaborated with teams to deliver efficient digital solutions.',
      'Assisted in website development and system configuration tasks.',
      'Supported frontend and backend implementation for web projects.',
      'Participated in troubleshooting and technical support activities.',
    ],
    tags: [
      'Odoo',
      'E-Commerce',
      'Frontend/Backend',
      'System Integrations',
      'Troubleshooting',
    ],
  },
  {
    id: 'fshf-it',
    role: 'IT Specialist',
    company: 'Albanian Football Federation',
    period: '10/2024 – 01/2025',
    location: 'Tirana',
    category: 'it',
    highlights: [
      'Working as an IT Specialist at the football federation taught me how to manage and maintain critical IT infrastructure in high-pressure environments, especially during major tournaments and events.',
      'Gained hands-on experience with network security, data management, and live system monitoring to ensure uninterrupted operations.',
      'Collaborating with various departments helped develop strong communication skills and a deeper understanding of how technology supports sports administration.',
      'This role also enhanced problem-solving abilities through quickly addressing technical issues to keep operations running smoothly.',
    ],
    tags: ['IT Infrastructure', 'Network Security', 'Data Management', 'Live Monitoring'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uet-msc',
    degree: 'Master’s Degree in Computer Engineering (Cybersecurity Profile)',
    institution: 'European University of Tirana',
    period: '10/2025 – Present',
    status: 'In Progress',
    highlights: [
      'Advanced studies in cybersecurity, computer engineering, network security, and protection of information systems.',
      'Ethical hacking, vulnerability assessment, cyber risk management, and data protection.',
      'Secure software development, system architecture, digital forensics, incident response, cryptography, and cyber-threat monitoring.',
    ],
  },
  {
    id: 'uet-bsc',
    degree: 'Bachelor’s Degree – IT (Software Developer)',
    institution: 'European University of Tirana',
    period: '10/2022 – 07/2025',
    status: 'Completed',
    highlights: [
      'Built and maintained computer networks, organized computer infrastructure efficiently, and managed security in information systems.',
      'Developed and maintained databases, built software across programming languages, and designed graphical user interfaces.',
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
    category: 'Frontend Development',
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
      'Admin Authentication & Dashboards',
      'Postman',
      'Visual Studio Code',
    ],
  },
  {
    category: 'Databases & Data',
    items: [
      'SQL',
      'PostgreSQL',
      'MongoDB',
      'Database Management',
      'Database Design',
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
      'Usability Testing',
      'Edge-Case Testing',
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
      'Incident Response & Digital Forensics',
      'Cryptography',
      'Secure Software Development',
      'Microsoft Office',
      'Gmail',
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
      'Vectura Solutions (01/06/2026 – 01/01/2027): CRM & Marketing Automation Specialist — Oracle Responsys campaigns, RPL dynamic content, SQL segmentation & A/B testing.',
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
      'Test IO (04/2025 – 12/2026): Exploratory and functional testing across web and mobile applications.',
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
      'Datech Sh.P.K (06/2025 – 05/2026): E-commerce configuration, Odoo database customization, and web integrations.',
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
