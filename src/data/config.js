export const siteConfig = {
  name: 'Vedhanth M',
  title: 'CS Engineering Student · Full Stack Developer · ML Enthusiast · Data Analyst',
  tagline: 'Building production-ready web apps, data pipelines, and ML solutions — while pursuing my B.E. in CSE at Sri Eshwar College of Engineering.',
  email: 'VEDHANTH.M2024CSE@SECE.AC.IN',
  github: 'https://github.com/vedhanthm2024cse-cmd',
  linkedin: 'https://www.linkedin.com/in/vedhanth-m-900376341',
  twitter: '#',
  resumeUrl: '#',
}

export const navLinks = [
  { label: 'About',           href: '#about' },
  { label: 'Skills',          href: '#skills' },
  { label: 'Projects',        href: '#projects' },
  { label: 'Education',       href: '#education' },
  { label: 'Coding Profiles', href: '#coding-profiles' },
  { label: 'Contact',         href: '#contact' },
]

export const aboutData = {
  bio: [
    "I'm Vedhanth M, a second-year Computer Science and Engineering student at Sri Eshwar College of Engineering (Class of 2028), actively seeking internship and placement opportunities where I can contribute immediate, measurable value.",
    "I specialize across three intersecting domains — Full Stack Development, Machine Learning, and Data Analytics. This cross-functional skill set allows me to own projects end-to-end: from designing RESTful APIs and responsive UIs to training predictive models and deriving actionable insights from data.",
    "I hold a strong foundation in Data Structures & Algorithms, regularly practice on LeetCode, and apply engineering fundamentals to build reliable, scalable software. I thrive in collaborative environments, adapt quickly to new tech stacks, and consistently deliver under deadlines.",
  ],
  stats: [
    { label: 'Graduation Year',   value: '2028' },
    { label: 'Projects Built',    value: '10+' },
    { label: 'LeetCode Problems', value: '100+' },
    { label: 'CGPA',              value: '8+' },
  ],
}

export const skillsData = [
  {
    category: 'Programming Languages',
    icon: 'code',
    items: [
      { name: 'Python',     icon: 'SiPython',     color: '#3776AB' },
      { name: 'C++',        icon: 'SiCplusplus',  color: '#00599C' },
      { name: 'C',          icon: 'SiC',          color: '#A8B9CC' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: 'layers',
    items: [
      { name: 'React',       icon: 'SiReact',       color: '#61DAFB' },
      { name: 'Flask',       icon: 'SiFlask',       color: '#ffffff' },
      { name: 'Tailwind CSS',icon: 'SiTailwindcss', color: '#06B6D4' },
    ],
  },
  {
    category: 'Databases',
    icon: 'database',
    items: [
      { name: 'MySQL',   icon: 'SiMysql',   color: '#4479A1' },
      { name: 'SQLite',  icon: 'SiSqlite',  color: '#003B57' },
      { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
    ],
  },
  {
    category: 'Tools',
    icon: 'tools',
    items: [
      { name: 'Git',     icon: 'SiGit',    color: '#F05032' },
      { name: 'GitHub',  icon: 'SiGithub', color: '#ffffff' },
      { name: 'VS Code', icon: 'VscVscode', color: '#007ACC' },
    ],
  },
]

export const projectsData = [
  {
    title: 'Smart Waste Management System',
    description:
      'Developed a full-stack municipal waste management platform enabling complaint registration, image uploads, task assignment, worker management, and analytics dashboards. Built with a role-based access control system serving citizens, workers, and admins through a unified interface.',
    domain: 'Full Stack · Cloud · Civic Tech',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Cloudinary'],
    github: 'https://github.com/vedhanthm2024cse-cmd/smart-waste-management-.git',
    live: null,
    featured: true,
    accent: '#6c63ff',
    highlights: [
      'Role-based access for Citizens, Workers & Admins',
      'Image uploads via Cloudinary CDN',
      'Real-time analytics dashboard',
      'JWT-secured REST API',
    ],
  },
  {
    title: 'Autonomous Robot for Precision Agriculture',
    description:
      'Developed an intelligent agriculture system using machine learning, OpenCV, image processing, and IoT technologies to monitor crop health and improve farming productivity.',
    domain: 'Machine Learning · IoT · Computer Vision',
    tags: ['Python', 'OpenCV', 'Machine Learning', 'IoT', 'Image Processing'],
    github: 'https://github.com/vedhu27/SIH-INGRES-CHATBOT.git',
    live: null,
    featured: false,
    accent: '#10b981',
  },
  {
    title: 'Bank Management System',
    description:
      'Designed and implemented a relational database application using MySQL with normalization, ER modeling, transaction management, and complete CRUD operations for banking workflows.',
    domain: 'Database · Backend · Systems',
    tags: ['MySQL', 'SQL', 'ER Modeling', 'Normalization', 'CRUD'],
    github: 'https://github.com/vedhanthm2024cse-cmd/threatsim.git',
    live: null,
    featured: false,
    accent: '#f59e0b',
  },
]

export const educationData = [
  {
    type: 'primary',
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'Sri Eshwar College of Engineering',
    location: 'Coimbatore, Tamil Nadu',
    duration: '2024 – 2028',
    status: 'Currently Pursuing',
    courses: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Machine Learning',
    ],
  },
  {
    type: 'secondary',
    degree: 'Higher Secondary Certificate (XII)',
    institution: 'State Board of Higher Secondary Education',
    location: 'Tamil Nadu',
    duration: '2022 – 2024',
    status: 'Completed',
    courses: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
]

export const codingProfilesData = [
  {
    platform: 'LeetCode',
    icon: 'SiLeetcode',
    handle: 'Vedhu27',
    url: 'https://leetcode.com/u/Vedhu27/',
    description: 'Consistently practicing Data Structures & Algorithms — arrays, trees, graphs, dynamic programming, and system design fundamentals.',
    tags: ['DSA', 'Problem Solving', 'Algorithms'],
    color: '#FFA116',
    cta: 'View Profile',
  },
  {
    platform: 'GitHub',
    icon: 'SiGithub',
    handle: 'vedhanthm2024cse-cmd',
    url: 'https://github.com/vedhanthm2024cse-cmd',
    description: 'All projects, coursework, and open-source contributions live here — from full-stack applications to ML experiments.',
    tags: ['Open Source', 'Projects', 'Contributions'],
    color: '#a78bfa',
    cta: 'View Repositories',
  },
]
