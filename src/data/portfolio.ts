// All site content lives here. Edit this file to update the portfolio:
// no component changes are needed.

export const profile = {
  name: 'Mohamed Al Favaj M',
  shortName: 'Favaj',
  roles: ['Full Stack Developer', 'AI & Data Science Engineer', 'React & Next.js Developer', 'Open to Work'],
  tagline:
    'I build fast, reliable web applications and AI-powered products, from pixel-perfect interfaces to secure APIs and databases.',
  location: 'Dindigul, Tamil Nadu, India',
  email: 'mohamedalfavajm@gmail.com',
  phone: '+91 91505 93722',
  whatsapp: 'https://wa.me/919150593722',
  github: 'https://github.com/Favaj06',
  linkedin: 'https://www.linkedin.com/in/mohamed-al-favaj-m-b76037295/',
  resume: './Mohamed_Al_Favaj_Resume.pdf',
  availability: 'Open to work · Full-time & freelance',
};

/**
 * Contact form delivery (https://web3forms.com, free).
 * Paste your Web3Forms access key below and messages arrive straight in your inbox.
 * The key is public by design: it can only send to your email, so it is safe in frontend code.
 * While it is empty, the form falls back to opening the visitor's email app.
 */
export const contactForm = {
  web3formsKey: 'b86022ef-6e9b-4ef3-89f2-bd672494122f',
};

export const about = {
  paragraphs: [
    'I’m a Full Stack Developer and final-year B.Tech student in Artificial Intelligence & Data Science at Sri Ramakrishna Engineering College, Coimbatore.',
    'At Tacbot AI I shipped production frontend work on an enterprise AI platform with Next.js, React, TypeScript and Ant Design. Outside work I build complete products end to end: Spring Boot and Flask backends, PostgreSQL and MySQL databases, and machine-learning features that solve real problems.',
    'I care about clean architecture, responsive design and software that is easy to maintain. I’m open to full-time Full Stack / Software Developer roles, and I also help businesses turn ideas into working web applications as a freelancer.',
  ],
  stats: [
    { value: 2, suffix: '', label: 'Industry internships' },
    { value: 6, suffix: '+', label: 'Full-stack & AI projects' },
    { value: 3, suffix: '', label: 'Hackathon podiums & finals' },
    { value: 8.05, suffix: '', label: 'CGPA (B.Tech AI & DS)', decimals: 2 },
  ],
};

export type Service = { title: string; description: string; icon: 'web' | 'app' | 'api' | 'ai' };

export const services: Service[] = [
  {
    icon: 'web',
    title: 'Business Websites',
    description: 'Fast, responsive, SEO-friendly websites and landing pages that make your business look credible and bring in enquiries.',
  },
  {
    icon: 'app',
    title: 'Custom Web Applications',
    description: 'Dashboards, portals, booking, inventory and management systems built around how your business actually works.',
  },
  {
    icon: 'api',
    title: 'Backend & REST APIs',
    description: 'Secure APIs with Java Spring Boot, Flask or FastAPI, with authentication, role-based access and well-designed databases.',
  },
  {
    icon: 'ai',
    title: 'AI & Data Solutions',
    description: 'Recommendations, predictions, NLP and computer-vision features, plus analytics dashboards that turn data into decisions.',
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: 'Tacbot AI',
    role: 'Full Stack Developer Intern',
    period: 'Aug 2026 – Nov 2026',
    points: [
      'Migrated the AI-powered Tacbot module of an enterprise web application from Material UI to Ant Design with full feature parity.',
      'Built responsive interfaces and integrated REST APIs, managing state with Zustand and TanStack React Query.',
      'Improved performance and maintainability with skeleton loading screens, reusable design tokens, responsive layouts and CSS optimisation.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Ant Design', 'Zustand', 'React Query'],
  },
  {
    company: 'Emglitz Technologies',
    role: 'AI & Data Science Intern',
    period: 'Dec 2025',
    points: [
      'Applied data preprocessing, exploratory data analysis and machine learning to real-world problems in Python.',
      'Built an AI-based Smart Waste Management system for intelligent waste classification and sustainability.',
    ],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  badge?: string;
  github?: string;
  accent: string; // tailwind gradient classes
};

export const projects: Project[] = [
  {
    title: 'SmartJobs',
    subtitle: 'Job & Application Management System',
    description:
      'A production-style job portal with three roles: candidates apply and track applications, recruiters run a hiring pipeline, and admins moderate jobs and read analytics.',
    highlights: [
      'JWT auth with BCrypt and role-based access',
      'Validated hiring-pipeline state machine',
      'SQL reports using CTEs and window functions',
      '40 JUnit 5 + Mockito tests',
    ],
    stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'React', 'Tailwind', 'JWT'],
    github: 'https://github.com/Favaj06/smart-job-portal',
    accent: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'ReWear',
    subtitle: 'Smart Clothing Exchange & Donation Platform',
    description:
      'An AI-powered platform where users exchange clothes or donate them to orphanages through an NGO pickup system, with sustainability impact tracking.',
    highlights: [
      'Cosine-similarity item recommendations',
      'KMeans user clustering & Random Forest trends',
      'CO₂-savings and impact analytics dashboard',
    ],
    stack: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'Bootstrap', 'SQL'],
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Smart Tariff Management',
    subtitle: 'Gesture & Voice-Based Smart Energy Automation',
    description:
      'Control home appliances with hand gestures and voice while monitoring real-time energy consumption and tariff usage on a web dashboard.',
    highlights: ['Hand-gesture recognition with MediaPipe', 'Arduino hardware integration', 'Live energy & tariff dashboard'],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'Arduino'],
    badge: '🥉 3rd Place · IGCAR Hackathon',
    accent: 'from-amber-500 to-orange-500',
  },
  {
    title: 'AI Legal Compliance Advisor',
    subtitle: 'Privacy-Preserving Legal Analysis',
    description:
      'Analyses legal documents for regulatory compliance and returns clear insights through a secure web interface, with privacy designed in from the start.',
    highlights: ['NLP document analysis', 'ML-based compliance checks', 'Privacy-first architecture'],
    stack: ['Python', 'NLP', 'Machine Learning', 'FastAPI', 'Flask'],
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'MedAI',
    subtitle: 'AI-Based Smart Health Risk Prediction',
    description:
      'A healthcare analytics solution that predicts health risks early from patient data to support preventive care.',
    highlights: ['Risk-prediction models', 'Healthcare analytics'],
    stack: ['Python', 'Machine Learning', 'Data Analytics'],
    badge: 'Finalist · Shine Healthcare Hackathon',
    accent: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Smart Waste Management',
    subtitle: 'AI Waste Classification',
    description: 'Classifies waste intelligently to support recycling and sustainability, built during my internship at Emglitz Technologies.',
    highlights: ['Image-based waste classification', 'Sustainability focus'],
    stack: ['Python', 'Machine Learning', 'Computer Vision'],
    accent: 'from-lime-500 to-green-500',
  },
];

export const skillGroups: { title: string; skills: string[] }[] = [
  { title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go', 'C++', 'SQL'] },
  { title: 'Frontend', skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Ant Design', 'Material UI', 'Bootstrap 5', 'CSS Modules'] },
  { title: 'Backend & APIs', skills: ['Spring Boot', 'Flask', 'FastAPI', 'REST APIs', 'JWT Auth', 'Spring Security'] },
  { title: 'State & Data', skills: ['Zustand', 'React Query', 'PostgreSQL', 'MySQL', 'SQLite'] },
  { title: 'AI / ML', skills: ['Machine Learning', 'NLP', 'Computer Vision', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'Pandas', 'NumPy'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Maven', 'Vite', 'Design Tokens'] },
];

export const achievements = [
  {
    title: '3rd Place: Brilliant Bharath Hackathon',
    org: 'IGCAR & Ariviyal Sangam',
    description: 'Built an innovative gesture-based energy management system.',
    icon: 'trophy' as const,
  },
  {
    title: 'Finalist: Shine Healthcare Hackathon 2025',
    org: 'Tamil Nadu Dr. M.G.R. Medical University',
    description: 'MedAI, an AI-based smart health risk prediction system.',
    icon: 'medal' as const,
  },
  {
    title: 'Finalist: Israel–India Global Innovators Hackathon 2026',
    org: 'Sri Ramakrishna Engineering College, Coimbatore',
    description: 'Selected as a finalist among innovators from India and Israel.',
    icon: 'globe' as const,
  },
];

export const education = [
  {
    school: 'Sri Ramakrishna Engineering College',
    degree: 'B.Tech: Artificial Intelligence & Data Science',
    period: '2023 – 2027',
    score: 'CGPA 8.05 / 10',
  },
  {
    school: 'M.S.P. Solai Nadar Memorial Higher Secondary School',
    degree: 'Higher Secondary (HSC)',
    period: '2021 – 2023',
    score: '86.6%',
  },
];

export const certifications = [
  { name: 'Artificial Intelligence Foundation', issuer: 'Infosys Springboard' },
  { name: 'Introduction to Natural Language Processing', issuer: 'Infosys Springboard' },
  { name: 'Foundations: Data, Data Everywhere', issuer: 'Coursera' },
  { name: 'Build a Computer Vision App with Azure Cognitive Services', issuer: 'Coursera' },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
