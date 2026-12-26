export const PROFILE = {
  fullName: 'Selvakumar Prakasavel',
  shortBrand: 'Selva',
  brandSuffix: 'Craft',
  role: 'Frontend Developer',
  email: 'iamselvakumarp@gmail.com',
  phone: '+91 9342990427',
  location: 'Chennai, TN, India'
};

export const CERTIFICATES = [
  {
    id: 'hcl-dx',
    title: 'HCL Digital Experience Developer',
    issuer: 'HCLTech',
    date: '2025',
    credentialId: 'HCL-DX-2025',
    iconClass: 'cert-icon-purple',
    iconType: 'ribbon',
    summary:
      'Industry certification recognizing proficiency in building, optimizing, and delivering enterprise digital experiences, responsive web components, and scalable UI solutions within HCLTech.',
    skills: ['Digital Experience', 'React.js', 'UI Performance', 'Enterprise Web']
  },
  {
    id: 'tcs-nqt',
    title: 'TCS National Qualifier Test – Cognitive',
    issuer: 'TCS iON',
    date: '2024',
    credentialId: 'TCS-ION-NQT-2024',
    iconClass: 'cert-icon-cyan',
    iconType: 'badge',
    summary:
      'National-level assessment validating analytical reasoning, quantitative aptitude, problem-solving speed, and verbal proficiency.',
    skills: ['Analytical Reasoning', 'Problem Solving', 'Quantitative Skills', 'Communication']
  },
  {
    id: 'guvi-python',
    title: 'Python Certification',
    issuer: 'GUVI × Google for Education',
    date: '2024',
    credentialId: 'GUVI-PY-2024',
    iconClass: 'cert-icon-blue',
    iconType: 'code',
    summary:
      'Certified by GUVI in partnership with Google for Education, covering Python fundamentals, control flow, functions, data structures, and practical scripting.',
    skills: ['Python', 'Data Structures', 'Algorithms', 'Scripting']
  }
];

export const ACHIEVEMENTS = [
  {
    title: 'Beyond Performance Award',
    org: 'HCLTech',
    description:
      'Recognized for delivering high-quality, user-friendly web interfaces using React.js within tight deadlines while improving UI performance, usability, and code scalability.'
  },
  {
    title: 'Academic Excellence Award',
    org: 'Selvamm Arts & Science College',
    description:
      'Recognized for outstanding academic performance, leadership, and significant contributions to extracurricular activities.'
  }
];

export const EXPERIENCE = [
  {
    role: 'Associate Consultant',
    company: 'HCLTech',
    location: 'Chennai, TN',
    period: '2023 – Present',
    overview:
      'HCLTech is a global technology company across 60 countries, delivering solutions in Digital, Engineering, Cloud, and AI.',
    highlights: [
      'Built and maintained responsive web applications using React.js, JavaScript, HTML5, and CSS3 for smooth, user-friendly interfaces.',
      'Developed reusable React components and integrated them with REST APIs to power dynamic and interactive pages.',
      'Improved page load speed by 40% through code optimization, lazy loading, and image compression.',
      'Increased development efficiency by 30% with reusable React components and modular code architecture.',
      'Designed clean UI/UX mockups in Figma and collaborated closely with design and backend teams to ship pixel-accurate features.',
      'Authored clear technical documentation and assisted senior developers in coding and debugging React components.'
    ]
  }
];

export const EDUCATION = [
  {
    degree: 'M.Sc. Computer Science',
    school: 'Selvamm Arts & Science College',
    location: 'Salem, India',
    period: '2021 – 2023',
    gpa: 'GPA 8.3 / 10.0'
  },
  {
    degree: 'B.Sc. Computer Science',
    school: 'Selvamm Arts & Science College',
    location: 'Salem, India',
    period: '2018 – 2021',
    gpa: 'GPA 8.0 / 10.0'
  }
];

export const IMPACT_HIGHLIGHTS = [
  {
    title: 'Performance Optimization',
    metric: '40% Faster',
    description:
      'Improved page load speed by 40% through code optimization, lazy loading, and image compression.'
  },
  {
    title: 'UI/UX Enhancement',
    metric: 'Figma → React',
    description:
      'Partnered with design teams to build responsive, visually engaging interfaces that boost user engagement.'
  },
  {
    title: 'Component Reusability',
    metric: '30% Efficiency',
    description:
      'Increased development efficiency by 30% by creating reusable React components and modular architecture.'
  }
];

export const SKILLS = [
  { name: 'React.js', level: 'Expert', percent: 95, key: 'react' },
  { name: 'JavaScript', level: 'Advanced', percent: 92, key: 'js' },
  { name: 'HTML5 & CSS3', level: 'Expert', percent: 94, key: 'htmlcss' },
  { name: 'Tailwind CSS', level: 'Advanced', percent: 90, key: 'tailwind' },
  { name: 'Next.js', level: 'Proficient', percent: 86, key: 'nextjs' },
  { name: 'Figma & UI/UX', level: 'Advanced', percent: 88, key: 'figma' }
];

export const TOOLKIT_GROUPS = [
  {
    label: 'Languages & Frameworks',
    items: ['Python', 'Bootstrap', 'REST APIs', 'WordPress']
  },
  {
    label: 'UI/UX Design Tools',
    items: ['Figma', 'Canva', 'Adobe', 'Proto.io']
  },
  {
    label: 'Editors & Workflow',
    items: ['VS Code', 'Sublime Text', 'Google Colab', 'Web Deployment', 'Debugging']
  },
  {
    label: 'Languages Spoken',
    items: ['English (Proficient)', 'Tamil (Native)']
  },
  {
    label: 'Interests',
    items: ['Playing Cricket', 'Gaming', 'Designing', 'Photography']
  }
];

export const PROJECTS = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Productivity App UI',
    badge: 'UI/UX Showcase',
    image: './assets/images/project-taskflow.jpg',
    description:
      'A sleek Kanban and sprint productivity web app concept demonstrating reusable React component architecture, status pills, keyboard shortcuts, and dark glassmorphic focus mode.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Figma'],
    features: [
      'Modular Kanban board built with reusable React cards',
      'Dark cosmic glass theme with smooth micro-interactions',
      'Fast filtering, sprint metrics, and responsive layout',
      'Optimized bundle with lazy-loaded views'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  },
  {
    id: 'nexora',
    title: 'Nexora',
    subtitle: 'Admin Dashboard',
    badge: 'Frontend Concept',
    image: './assets/images/project-nexora.jpg',
    description:
      'Enterprise analytics dashboard showcase featuring interactive revenue trends, traffic donut rings, KPI cards, and clean sidebar navigation designed in Figma and React.',
    tags: ['Next.js', 'React.js', 'REST APIs', 'Tailwind CSS'],
    features: [
      'Reusable KPI widget grid with responsive breakpoints',
      'Interactive analytics curves and traffic source rings',
      'API-ready recent transactions table with status badges',
      'Clean component documentation for rapid scaling'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  },
  {
    id: 'travelease',
    title: 'TravelEase',
    subtitle: 'Travel Website',
    badge: 'Web Design',
    image: './assets/images/project-travelease.jpg',
    description:
      'A sunlit, conversion-focused travel discovery and booking homepage showcasing crisp typography, responsive coastal hero imagery, and intuitive search flows.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    features: [
      'Floating multi-criteria destination & date search bar',
      'Image compression and lazy loading for faster paint times',
      'Clean responsive header navigation and mobile drawer',
      'Accessible contrast ratios across bright imagery'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  },
  {
    id: 'fitlife',
    title: 'FitLife',
    subtitle: 'Fitness App UI',
    badge: 'Mobile UI',
    image: './assets/images/project-fitlife.jpg',
    description:
      'Clean mobile fitness interface concept created around bold step metrics, circular activity rings, heart-rate curves, and weekly workout bars.',
    tags: ['Figma', 'UI/UX', 'Proto.io', 'Canva'],
    features: [
      'Intuitive activity rings and clear daily goal hierarchy',
      'Heart-rate trend graphs and weekly workout progress bars',
      'Consistent violet-on-white design system components',
      'Clickable interactive prototype ready for React handoff'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  },
  {
    id: 'cryptopulse',
    title: 'CryptoPulse',
    subtitle: 'Fintech Web App',
    badge: 'UI Concept',
    image: './assets/images/project-cryptopulse.jpg',
    description:
      'Real-time digital asset dashboard mockup featuring candlestick visualizations, allocation rings, and sleek high-contrast asset tracking cards.',
    tags: ['React.js', 'Next.js', 'REST APIs', 'Tailwind CSS'],
    features: [
      'Crisp dark-mode hierarchy for dense financial metrics',
      'Modular portfolio balance and asset ticker cards',
      'Smooth hover states with subtle neon accent lighting',
      'Designed for responsive desktop & tablet workflows'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  },
  {
    id: 'pixelstudio',
    title: 'PixelStudio',
    subtitle: '3D Design Platform',
    badge: '3D Showcase',
    image: './assets/images/project-pixelstudio.jpg',
    description:
      'Creative 3D studio interface concept pairing a central interactive viewport with sleek floating glass toolbars for materials, lighting, and hierarchy.',
    tags: ['CSS 3D', 'Canvas3D', 'Figma', 'JavaScript'],
    features: [
      'Floating glassmorphic inspector panels and viewport controls',
      'Balanced visual density for creative power users',
      'Consistent icon language and dark studio palette',
      'Interactive 3D motion inspiration for web apps'
    ],
    demoUrl: '#contact',
    codeUrl: 'https://github.com/'
  }
];

export const CV_TEXT = `SELVAKUMAR PRAKASAVEL
Frontend Developer | React JS | UI/UX Design
Phone: +91 9342990427 | Email: iamselvakumarp@gmail.com | Location: Chennai, TN

SUMMARY
Frontend Developer with 3+ years of experience in creating and improving responsive web
applications and UI/UX design, expert in React.js and component-based development.
Experienced in developing high-performing websites with JavaScript, HTML5, and CSS3
using React.js and Next.js to build fast, scalable, and user-friendly web solutions.

EXPERIENCE
Associate Consultant — HCLTech (Chennai, TN | 2023 – Present)
- Built and maintained responsive web applications using React.js, JavaScript, HTML, and CSS.
- Developed reusable React components and integrated them with REST APIs.
- Improved page load speed by 40% through code optimization, lazy loading, and image compression.
- Increased development efficiency by 30% via reusable React components and modular architecture.
- Created clean UI/UX designs in Figma and collaborated closely with design and backend teams.
- Wrote clear documentation and assisted senior developers in coding and debugging React features.

SKILLS
- Programming: JavaScript, HTML5, CSS3, Python
- Frameworks & Libraries: React.js, Next.js, Bootstrap, Tailwind CSS
- UI/UX Design Tools: Figma, Canva, Adobe, Proto.io
- Code Editors: Visual Studio Code, Sublime Text, Google Colab
- Additional Skills: WordPress, Web Deployment, Debugging, REST APIs

EDUCATION
- M.Sc. Computer Science — Selvamm Arts & Science College, Salem (2021 – 2023) | GPA: 8.3 / 10.0
- B.Sc. Computer Science — Selvamm Arts & Science College, Salem (2018 – 2021) | GPA: 8.0 / 10.0

CERTIFICATIONS
- HCL Digital Experience Developer — HCLTech (2025)
- TCS National Qualifier Test - Cognitive — TCS iON (2024)
- Python Certification — GUVI in partnership with Google for Education (2024)

KEY ACHIEVEMENTS
- Beyond Performance Award — High-quality React.js UI delivery within tight deadlines.
- Academic Excellence Award — Outstanding academic performance, leadership, and extracurriculars.

LANGUAGES: English (Proficient), Tamil (Native)
INTERESTS: Playing Cricket, Gaming, Designing, Photography
`;
