/**
 * Single source of truth for all portfolio content.
 * Edit here — every page reads from this file.
 *
 * NOTE: Where you see comments marked [enrich], those are spots where
 * real numbers/metrics would significantly strengthen the copy.
 * Add them when you have figures you're confident in.
 */

export const person = {
  name: 'Mohammed Suhail',
  shortName: 'Suhail',
  role: 'Senior Software Engineer',
  location: 'Dubai, UAE',
  email: 'suhail3k@gmail.com',
  phone: '+971 56 744 0267',
  phoneHref: 'tel:+971567440267',
  yearsExperience: 6,
  resumeUrl: '/resume/Mohammed-Suhail-Resume.pdf',
  availability: 'Open to new opportunities',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mohammedsuhailk',
    github: 'https://github.com/suhail56',
    instagram: 'https://www.instagram.com/suhail_kottayil',
  },
};

export interface Job {
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  summary: string;
  achievements: string[];
  tech: string[];
}

export const jobs: Job[] = [
  {
    index: '01',
    role: 'Senior Software Developer',
    company: 'Creative City Free Zone — Government Authority',
    location: 'Fujairah, UAE',
    period: 'Apr 2023 — Present',
    current: true,
    summary:
      'Lead engineer for the digital infrastructure of a UAE government free-zone authority.',
    achievements: [
      'Design and operate the ERP & CRM platforms that run the authority\u2019s licensing, visa and compliance operations, built on Java Spring Boot and PHP Laravel.',
      'Engineered secure data-integration and payment systems connecting the authority with the UAE Ministry of Economy.',
      'Own server infrastructure end-to-end: deployment, monitoring and optimization of cloud services on AWS.',
      'Introduced API management, microservices architecture and Docker containerization across the platform.',
      // [enrich] e.g. number of licenses/visas processed per year, uptime, performance gains
    ],
    tech: ['Java', 'Spring Boot', 'PHP', 'Laravel', 'AWS', 'Docker', 'Microservices'],
  },
  {
    index: '02',
    role: 'Software Developer',
    company: 'Zone Delivery Services LLC',
    location: 'Dubai, UAE',
    period: 'Mar 2021 — Mar 2023',
    current: false,
    summary:
      'Full-stack developer on operations platforms for a Dubai delivery-services group.',
    achievements: [
      'Engineered core modules of the company\u2019s ERP & CRM software across Java Spring Boot and PHP Laravel services.',
      'Architected high-performance REST APIs serving real-time data to frontend applications with minimal latency.',
      'Refactored legacy codebases with the engineering team, significantly reducing service loading times.',
      // [enrich] e.g. latency numbers, number of API endpoints/services, team size
    ],
    tech: ['Laravel', 'Spring Boot', 'MySQL', 'REST APIs'],
  },
  {
    index: '03',
    role: 'Software Engineer',
    company: 'Quest Innovative Solutions (P) Ltd',
    location: 'Kerala, India',
    period: 'Jul 2020 — Jan 2021',
    current: false,
    summary: 'Full-stack delivery of client projects across Java and PHP ecosystems.',
    achievements: [
      'Delivered full-stack solutions spanning HTML, CSS and JavaScript frontends with PHP, Java and MySQL backends.',
      'Shipped multiple client projects on Java and PHP frameworks, from concept through deployment.',
      'Ran R&D on new technical implementations and feature sets adopted in production projects.',
    ],
    tech: ['PHP', 'Java', 'MySQL', 'JavaScript'],
  },
];

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: 'government' | 'enterprise';
  client: string;
  year: string;
  role: string;
  stack: string[];
  liveUrl: string;
  image: 'creative-city' | 'cc-portal' | 'rider-souq' | 'zone-msp';
  summary: string;
  overview: string[];
  capabilities: string[];
  outcome: string;
}

export const projects: Project[] = [
  {
    slug: 'creative-city',
    index: '01',
    name: 'Creative City',
    tagline: 'Public government portal for a UAE free-zone authority',
    category: 'government',
    client: 'Creative City Free Zone Authority — Fujairah',
    year: '2023 — Present',
    role: 'Senior Software Developer',
    stack: ['PHP', 'Laravel', 'MySQL'],
    liveUrl: 'https://creativecity.gov.ae',
    image: 'creative-city',
    summary:
      'The official public portal of Creative City, Fujairah\u2019s free-zone authority for media, events and technology businesses.',
    overview: [
      'Creative City is a UAE free-zone authority serving thousands of businesses across media, events, consulting and technology clusters. The public portal is the authority\u2019s digital front door — where entrepreneurs explore licensing packages, start applications and access authority services.',
      'The platform presents the authority\u2019s licensing catalog — including instant-license packages — and channels prospective businesses into the application pipeline, while giving existing license holders access to services and information.',
    ],
    capabilities: [
      'Business licensing catalog across media, events and technology clusters',
      'Instant-license application funnel with package comparison',
      'Service directory and information access for existing license holders',
      'Integration surface with the authority\u2019s internal management systems',
    ],
    outcome:
      'Serves as the primary public interface for the free zone\u2019s business-registration pipeline, connecting prospective entrepreneurs with the authority\u2019s licensing services.',
    // [enrich] applications started per month, traffic, performance metrics
  },
  {
    slug: 'cc-portal',
    index: '02',
    name: 'CC Portal',
    tagline: 'Enterprise back-office system for government operations',
    category: 'government',
    client: 'Creative City Free Zone Authority — Fujairah',
    year: '2023 — Present',
    role: 'Senior Software Developer',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Docker'],
    liveUrl: 'https://sys.ccfz.ae',
    image: 'cc-portal',
    summary:
      'The internal management system that runs the free zone\u2019s organization operations — licensing, visas, HR and compliance.',
    overview: [
      'CC Portal is the operational backbone of the Creative City authority. Where the public portal faces outward, this system faces inward: it is where the authority\u2019s staff process license applications, manage visa workflows, run HR operations and monitor regulatory compliance.',
      'Built on Java Spring Boot with a microservices architecture, the platform integrates with UAE government systems — including secure data exchange with the Ministry of Economy — and handles payment processing for authority services.',
    ],
    capabilities: [
      'License lifecycle management — issuance, renewal, amendment and cancellation',
      'Visa application processing workflows for establishment-card and residency services',
      'HR operations and internal administration',
      'Compliance monitoring and reporting',
      'Payment system integration for government service fees',
      'Secure data integration with the UAE Ministry of Economy',
    ],
    outcome:
      'Runs the day-to-day operations of a government free-zone authority, centralizing licensing, visa, HR and compliance work in a single system.',
    // [enrich] number of active licenses managed, processing-time improvements, user counts
  },
  {
    slug: 'rider-souq',
    index: '03',
    name: 'Rider Souq',
    tagline: 'Operations platform for a delivery-services business',
    category: 'enterprise',
    client: 'Zone Delivery Services LLC — Dubai',
    year: '2021 — 2023',
    role: 'Software Developer',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    liveUrl: 'https://ridersouq.com',
    image: 'rider-souq',
    summary:
      'Backend platform powering business operations for a Dubai delivery-services company.',
    overview: [
      'Rider Souq is the operations platform of Zone Delivery Services, a Dubai-based delivery group. The system manages the company\u2019s core business activity — accounting, procurement, project management and operational-risk compliance — through a set of Java Spring Boot services.',
      'A large part of the work was architectural: high-performance REST APIs serving real-time operational data to frontend applications, and systematic refactoring of legacy code that significantly reduced service loading times.',
    ],
    capabilities: [
      'Real-time REST APIs serving operational data to client applications',
      'Accounting and procurement workflow modules',
      'Project and operational-risk management',
      'Legacy-system refactoring and performance modernization',
    ],
    outcome:
      'Carried the company\u2019s daily operations across accounting, procurement and project management, with measurably faster services after the legacy refactoring program.',
    // [enrich] latency before/after, number of riders/operations managed
  },
  {
    slug: 'zone-msp',
    index: '04',
    name: 'Zone MSP',
    tagline: 'Multi-service business management platform',
    category: 'enterprise',
    client: 'Zone Delivery Services LLC — Dubai',
    year: '2021 — 2023',
    role: 'Software Developer',
    stack: ['PHP', 'Laravel', 'MySQL'],
    liveUrl: 'https://zonemsp.com',
    image: 'zone-msp',
    summary:
      'Integrated web application for the day-to-day operations of a multi-solution service provider.',
    overview: [
      'Zone MSP — Zone Multi Solution Provider — is the Laravel-based web platform supporting the Zone group\u2019s service operations. Where Rider Souq handles the delivery-operations core in Java, Zone MSP covers the surrounding business workflows in a unified web application.',
      'The platform consolidates accounting, procurement and risk-management workflows into a single system, replacing fragmented manual processes with structured, auditable operations.',
    ],
    capabilities: [
      'Unified accounting workflows for day-to-day business operations',
      'Procurement management with structured approval flows',
      'Operational risk tracking and compliance support',
      'Consolidated reporting across business functions',
    ],
    outcome:
      'Became the central operations tool for the service-provider business, consolidating workflows that previously ran across disconnected processes.',
    // [enrich] user counts, transaction volumes, time saved
  },
];

export interface SkillGroup {
  label: string;
  index: string;
  items: { name: string; note?: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend Engineering',
    index: 'A',
    items: [
      { name: 'Java', note: 'primary' },
      { name: 'Spring Boot', note: 'microservices' },
      { name: 'PHP', note: 'primary' },
      { name: 'Laravel', note: 'APIs & apps' },
      { name: 'Node.js' },
      { name: 'REST API design' },
    ],
  },
  {
    label: 'Frontend',
    index: 'B',
    items: [
      { name: 'React / Next.js' },
      { name: 'Vue.js' },
      { name: 'TypeScript / JavaScript' },
      { name: 'HTML / CSS' },
      { name: 'Bootstrap / Tailwind' },
    ],
  },
  {
    label: 'Infrastructure & Data',
    index: 'C',
    items: [
      { name: 'AWS', note: 'deployment & ops' },
      { name: 'Docker / CI-CD' },
      { name: 'PostgreSQL / MySQL' },
      { name: 'SQL Server' },
      { name: 'Redis' },
      { name: 'Git / Jira' },
    ],
  },
];

export const terminalCommands = [
  'help',
  'whoami',
  'about',
  'experience',
  'projects',
  'skills',
  'contact',
  'resume',
  'socials',
  'clear',
];
