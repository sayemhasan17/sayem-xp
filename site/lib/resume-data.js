// Structured résumé data for Sayem XP (the on-screen CV and the About Me window).
// Email, GitHub, and LinkedIn are also read from ctx.site settings so the admin panel stays in sync.

export const resume = {
  name: 'Sayem Hasan',
  nickname: 'Sayem',
  tagline: 'Computer Science Undergraduate | Web Developer',
  location: 'Dhaka-1207, Bangladesh',
  phone: '01704040351',
  github: 'https://github.com/sayemhasan17',

  summary:
    'Computer Science undergraduate with hands-on experience building responsive websites and interactive web applications. ' +
    'Comfortable working with JavaScript, TypeScript, React, HTML, CSS, and Python, with project experience involving WebGL2, ' +
    'browser-based state management, and deployment workflows. Also brings experience in information management, administrative ' +
    'coordination, and event operations. Seeking frontend development or web development internship and entry-level opportunities ' +
    'in Bangladesh or remotely.',

  // factual highlights from the CV (strip under the summary)
  stats: [
    { n: 'BSc CS', l: 'BRAC University (2025–2028)' },
    { n: '3.30', l: 'Current CGPA' },
    { n: '5.00', l: 'HSC & SSC GPA (DRMC)' },
    { n: '3', l: 'Languages: BN · EN · JA' },
  ],

  experience: [
    {
      title: 'Freelance Web Developer & AI Automation',
      org: 'Freelance',
      location: 'Dhaka / Remote',
      dates: 'June 2024 – Present',
      bullets: [
        'Develop responsive web interfaces and interactive website experiences for project-based work.',
        'Translate project requirements into structured layouts and user-facing functionality.',
        'Work with modern frontend tools, version control, debugging, and deployment workflows.',
        'Explore AI workflow automation and practical ways to streamline repetitive tasks.',
      ],
    },
    {
      title: 'Office Secretary',
      org: 'DRMC Science Club',
      location: 'Dhaka, Bangladesh',
      dates: 'November 2022 – November 2023',
      bullets: [
        'Supported club administration, documentation, and internal communication.',
        'Assisted with event coordination, scheduling, and operational arrangements.',
        'Helped maintain organised records and support day-to-day club activities.',
      ],
    },
    {
      title: 'Office Executive',
      org: 'Bhoroshsthal',
      location: 'Dhaka, Bangladesh',
      dates: 'October 2019 – December 2020',
      bullets: [
        'Supported information and records management through organised data handling and documentation.',
        'Assisted with event operations, scheduling, and logistical coordination.',
        'Helped maintain administrative workflows and day-to-day operational records.',
      ],
    },
  ],

  ventures: [],

  projects: [
    {
      title: 'LOOPWELL — Interactive Crochet Bouquet Store Demo',
      org: 'HTML, CSS, TypeScript, WebGL2, Vite, localStorage, Vercel',
      dates: 'github.com/sayemhasan17/loopwell',
      bullets: [
        'Built a product showcase for a handmade crochet bouquet concept, with interactive browsing and bouquet customisation.',
        'Implemented a demo shopping bag using browser localStorage; the site does not process real orders or payments.',
      ],
    },
    {
      title: 'RAVEL — Knitwear Storefront Website',
      org: 'React, TypeScript, Tailwind CSS, Vite, Canvas, localStorage',
      dates: 'ravel-website-one.vercel.app',
      bullets: [
        'Developed a responsive knitwear storefront with a product-focused, scroll-driven presentation.',
        'Implemented interactive product selection and a shopping cart experience with browser-based persistence.',
      ],
    },
  ],

  earlier: [],

  education: [
    {
      title: 'BSc in Computer Science',
      org: 'BRAC University',
      dates: '2025 – Expected 2028',
      note: 'Current CGPA: 3.30',
    },
    {
      title: 'Higher Secondary Certificate (HSC)',
      org: 'Dhaka Residential Model College',
      dates: '2023',
      note: 'GPA: 5.00',
    },
    {
      title: 'Secondary School Certificate (SSC)',
      org: 'Dhaka Residential Model College',
      dates: '2021',
      note: 'GPA: 5.00',
    },
  ],

  skills: [
    { label: 'Programming', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
    { label: 'Frontend', items: ['HTML', 'CSS', 'Tailwind CSS', 'React'] },
    { label: 'Python & Data', items: ['Pandas', 'NumPy', 'Matplotlib'] },
    { label: 'Web Tools & Concepts', items: ['Vite', 'Git', 'GitHub', 'WebGL2', 'Canvas', 'localStorage', 'Vercel'] },
    { label: 'Currently Learning', items: ['MERN stack', 'Machine Learning (ML)', 'Retrieval-Augmented Generation (RAG)', 'Bash', 'C', 'AI workflow automation'] },
  ],
  // kept for older callers
  tools: ['Vite', 'Git', 'GitHub', 'WebGL2', 'Canvas', 'localStorage', 'Vercel'],
  languages: ['Bengali (Native)', 'English (Fluent)', 'Japanese (Basic)'],
  interests: ['Frontend Development', 'Interactive Web Apps', 'AI Workflow Automation'],

  // Short highlight cards (About Me window)
  highlights: [
    { key: 'su', title: 'Web Developer', text: 'Building responsive websites and interactive web applications with JavaScript, TypeScript, React, HTML, CSS, and WebGL2.' },
    { key: 'research', title: 'CS Undergraduate', text: 'Pursuing BSc in Computer Science at BRAC University (2025–2028, CGPA 3.30); DRMC alumnus (HSC & SSC GPA 5.00).' },
    { key: 'sharpz', title: 'Experience', text: 'Freelance Web Developer & AI Automation (June 2024–Present), Office Secretary at DRMC Science Club, and Office Executive at Bhoroshsthal.' },
    { key: 'canopy', title: 'Currently Learning', text: 'Exploring MERN stack, Machine Learning (ML), Retrieval-Augmented Generation (RAG), Bash, C, and AI workflow automation.' },
  ],

  // Chips for the About Me window
  chips: ['JavaScript', 'TypeScript', 'React', 'HTML', 'CSS', 'Tailwind CSS', 'Python', 'Java', 'SQL', 'WebGL2', 'Canvas', 'Vite', 'Git', 'GitHub', 'Vercel', 'localStorage'],
};

export default resume;
