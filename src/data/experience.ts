import type { ExperienceEntry } from '@/types/portfolio';

export const experience: readonly ExperienceEntry[] = [
  {
    kind: 'Personal & team projects',
    role: 'Full-Stack Developer',
    organization: 'Team & personal projects',
    period: '2025 – Present',
    highlights: [
      'Built full-stack web apps (school, garage and transport management systems) with React, Node.js and Express',
      'Worked in a team on shared GitHub repositories, using Git branches and code reviews',
      'Designed responsive interfaces that work on mobile, tablet and desktop',
      'Built and deployed my own portfolio with a working contact form',
    ],
    tech: ['React', 'Node.js', 'Express', 'Tailwind', 'Git'],
  },
  {
    kind: 'Personal & team projects',
    role: 'Team Member, Full-Stack Developer',
    organization: 'Restaurant Management System (team project)',
    period: '2025',
    highlights: [
      'Developed a restaurant management and food-ordering system together with a team of developers',
      'Collaborated through a shared GitHub repository using branches, pull requests and merge reviews',
      'Split the work between frontend and backend and integrated both through REST APIs',
      'Contributed to features such as menu browsing, cart, favourites and order tracking',
    ],
    tech: ['React', 'Node.js', 'Express', 'REST API', 'Git & GitHub'],
  },
  {
    kind: 'Academic',
    role: 'B.Sc. Software Engineering student',
    organization: 'Injibara University',
    period: 'Currently enrolled · expected 2027',
    highlights: [
      'Coursework in algorithms, data structures, operating systems, databases and web security',
      'Applies academic foundations directly in hands-on projects',
    ],
    tech: ['Algorithms', 'Data Structures', 'Databases'],
  },
];
