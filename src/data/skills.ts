import type { Skill, SkillCategory } from '@/types/portfolio';

export const skillCategories: readonly SkillCategory[] = ['Frontend', 'Backend', 'Database', 'DevOps', 'Tools'];

/** No percentages or proficiency levels are shown, because none have been verified. */
export const skills: readonly Skill[] = [
  { name: 'HTML5', category: 'Frontend', icon: 'html5', description: 'Semantic, accessible page structure.' },
  { name: 'CSS3', category: 'Frontend', icon: 'css3', description: 'Responsive layouts, Flexbox and Grid.' },
  { name: 'JavaScript', category: 'Frontend', icon: 'javascript', description: 'The language of the web, on client and server.' },
  { name: 'TypeScript', category: 'Frontend', icon: 'typescript', description: 'Typed JavaScript for safer, maintainable code.' },
  { name: 'React', category: 'Frontend', icon: 'react', description: 'Component-based user interfaces.' },
  { name: 'React Native', category: 'Frontend', icon: 'reactnative', description: 'Cross-platform mobile apps with React.' },
  { name: 'Next.js', category: 'Frontend', icon: 'nextjs', description: 'Full-stack React framework with App Router.' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwindcss', description: 'Utility-first styling and design systems.' },

  { name: 'Node.js', category: 'Backend', icon: 'nodejs', description: 'JavaScript runtime for servers and tooling.' },
  { name: 'Express', category: 'Backend', icon: 'express', description: 'Minimal web framework for REST APIs.' },
  { name: 'NestJS', category: 'Backend', icon: 'nestjs', description: 'Structured, TypeScript-first Node.js framework.' },
  { name: 'Python', category: 'Backend', icon: 'python', description: 'Scripting, algorithms and general programming.' },
  { name: 'C++', category: 'Backend', icon: 'cplusplus', description: 'Systems and algorithm fundamentals.' },
  { name: 'C#', category: 'Backend', icon: 'csharp', description: 'Object-oriented programming on .NET.' },

  { name: 'PostgreSQL', category: 'Database', icon: 'postgresql', description: 'Relational database with advanced SQL features.' },
  { name: 'MySQL', category: 'Database', icon: 'mysql', description: 'Relational database used in my management systems.' },
  { name: 'MongoDB', category: 'Database', icon: 'mongodb', description: 'Document database for flexible data models.' },

  { name: 'Docker', category: 'DevOps', icon: 'docker', description: 'Containers for repeatable environments.' },
  { name: 'AWS', category: 'DevOps', icon: 'aws', description: 'Cloud infrastructure and hosting.' },
  { name: 'Kubernetes', category: 'DevOps', icon: 'kubernetes', description: 'Container orchestration.' },

  { name: 'Git', category: 'Tools', icon: 'git', description: 'Version control with branches and reviews.' },
  { name: 'GitHub', category: 'Tools', icon: 'github', description: 'Collaboration, pull requests and code hosting.' },
  { name: 'VS Code', category: 'Tools', icon: 'vscode', description: 'Primary code editor.' },
  { name: 'Postman', category: 'Tools', icon: 'postman', description: 'Designing and testing REST APIs.' },
  { name: 'Figma', category: 'Tools', icon: 'figma', description: 'Interface design and prototyping.' },
];
