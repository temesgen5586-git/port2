/** Single source of truth for personal information (taken from the original portfolio). */
export const profile = {
  name: 'Temesgen Worku',
  firstName: 'Temesgen',
  title: 'Full-Stack Developer with DevOps Capabilities',
  tagline: 'Building innovative solutions for a better digital world.',
  intro:
    'I build modern, scalable, and user-friendly web and mobile applications using contemporary technologies and software engineering practices.',
  bio: [
    "I'm a Full-Stack Developer and Software Engineering student who builds modern, scalable web applications from UI to database.",
    'I work with React, Node.js, Express, and MySQL, combining hands-on project experience with a strong academic foundation in software engineering.',
    'My software engineering studies give me a deep understanding of algorithms, data structures, and system design, the foundations that separate good code from great software. I am constantly learning, building real projects, and looking for opportunities to grow as a developer.',
  ],
  traits: ['Problem Solver', 'Team Player', 'Tech Enthusiast'],
  journey: [
    { title: 'Learning', description: 'Fundamentals of programming, web technologies, and computer science.' },
    { title: 'Building', description: 'Small projects: static sites, simple apps, CLI tools.' },
    { title: 'Experimenting', description: 'Full-stack apps with React, Node.js, and databases.' },
    { title: 'Developing', description: 'Real projects with authentication, APIs, and deployment.' },
    { title: 'Growing', description: 'Software engineering principles, architecture, and testing.' },
  ],
  currently: [
    { label: 'Focus', value: 'Building production-ready web apps' },
    { label: 'Learning', value: 'Advanced system design & cloud' },
    { label: 'Open to', value: 'Internships, freelance, junior roles' },
  ],
  whatIBuild: [
    'Responsive web applications with React and Next.js',
    'REST APIs with Node.js and Express',
    'Management systems backed by relational databases',
  ],
  interests: ['Coffee-driven developer', 'Strategy game enthusiast', 'Continuous learner'],
  location: 'Bahir Dar, Ethiopia',
  email: 'temesgen5586@gmail.com',
  availability: 'Available for work',
  resumeUrl: '/resume/Temesgen-Worku-Resume.pdf',
} as const;
