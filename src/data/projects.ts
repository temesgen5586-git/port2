import type { Project } from '@/types/portfolio';
import examSystemImage from '@/assets/projects/exam-system.webp';
import abieGarageImage from '@/assets/projects/abie-garage.webp';
import restoDelightImage from '@/assets/projects/resto-delight.webp';
import transportImage from '@/assets/projects/transport-management.webp';

const stack = ['React', 'Node.js', 'Express', 'REST API'] as const;
const architecture = 'A React single-page frontend talks to a Node.js and Express backend through a REST API.';

export const projects: readonly Project[] = [
  {
    slug: 'exam-system',
    title: 'ExamSystem',
    tagline: 'Learn · Practice · Succeed',
    description: 'Secure online exams with instant results and progress tracking for students.',
    category: 'Web App',
    problem: 'Students need a simple, secure way to take exams online and see how they are progressing.',
    builtWith: 'A React interface communicates with a Node.js and Express REST API.',
    frameworks: ['React'],
    languages: ['JavaScript'],
    tools: ['Node.js', 'Express', 'REST API'],
    result: 'Students can take online exams, receive scores, and review their results and progress.',
    objectives: ['Let students register and sign in securely', 'Score exams instantly', 'Show result history and progress'],
    features: [
      'Student registration and secure login',
      'Multiple subjects and exam categories',
      'Instant scoring with result history',
      'Progress tracking and performance overview',
      'Fully responsive on phone, tablet and desktop',
    ],
    roadmap: ['Exam timer with auto-submit', 'Question bank', 'Anti-cheat tab detection', 'PDF result certificates'],
    tech: stack,
    architecture,
    accentColor: '#38BDF8',
    image: examSystemImage,
    imageAlt: 'ExamSystem online examination platform interface',
    githubUrl: 'https://github.com/temesgen5586-git/exam_system',
    demoUrl: null,
    liveUrl: null,
  },
  {
    slug: 'abie-garage',
    title: 'Abie Garage',
    tagline: 'Your Vehicle, Our Priority',
    description: 'Garage website for browsing services, booking repairs and managing customers.',
    category: 'Management System',
    problem: 'A garage needs an online presence where customers can see services and book repairs without calling.',
    builtWith: 'A React interface communicates with a Node.js and Express REST API.',
    frameworks: ['React'],
    languages: ['JavaScript'],
    tools: ['Node.js', 'Express', 'REST API'],
    result: 'Visitors can explore garage services and use the website to book repairs.',
    objectives: ['Present the garage services clearly', 'Allow online booking', 'Keep customer accounts'],
    features: [
      'Online service booking',
      'Service catalogue: general repair, oil change, tires, engine diagnostics',
      'Photo gallery and intro video',
      'Customer registration and login',
      'Contact page and 24/7 support information',
    ],
    roadmap: ['Booking calendar with SMS and email reminders', 'Vehicle service history', 'Admin dashboard and invoices'],
    tech: stack,
    architecture,
    accentColor: '#3B82F6',
    image: abieGarageImage,
    imageAlt: 'Abie Garage System website home page',
    githubUrl: 'https://github.com/temesgen5586-git/abiegarage',
    demoUrl: null,
    liveUrl: null,
  },
  {
    slug: 'resto-delight',
    title: 'RestoDelight',
    tagline: 'Good Food, Great Mood',
    description: 'Food ordering app with menu search, cart, favourites and order tracking.',
    category: 'Web App',
    problem: 'Restaurant customers want to browse a menu, order and follow their order in one place.',
    builtWith: 'A React interface communicates with a Node.js and Express REST API.',
    frameworks: ['React'],
    languages: ['JavaScript'],
    tools: ['Node.js', 'Express', 'REST API'],
    result: 'Customers can browse dishes, manage a cart and favourites, and follow orders.',
    objectives: ['Make the menu easy to search and filter', 'Provide a smooth cart and checkout flow', 'Let customers track orders'],
    features: [
      'Category filters and live dish search',
      'Ratings, favourites and shopping cart',
      'Offers and deals, with a first-order discount',
      'Order tracking and saved address book',
      'Light and dark mode with notifications',
    ],
    roadmap: ['Online payment (Chapa / Stripe)', 'Real-time order status with Socket.io', 'Admin menu and order management'],
    tech: stack,
    architecture,
    accentColor: '#10B981',
    image: restoDelightImage,
    imageAlt: 'RestoDelight food ordering app menu screen',
    githubUrl: 'https://github.com/temesgen5586-git/Restaurant-Management-System',
    demoUrl: null,
    liveUrl: null,
  },
  {
    slug: 'transport-management',
    title: 'Transport Management',
    tagline: 'Smarter Transport · Better Tomorrow',
    description: 'Manage fleets, drivers and shipments with live tracking and reports.',
    category: 'Management System',
    problem: 'Transport operators need one place to manage vehicles, drivers and shipments.',
    builtWith: 'A React interface communicates with a Node.js and Express REST API.',
    frameworks: ['React'],
    languages: ['JavaScript'],
    tools: ['Node.js', 'Express', 'REST API'],
    result: 'Operators can organize fleet, driver, and shipment information and view reports.',
    objectives: ['Track fleet status', 'Schedule and assign shipments', 'Report on operations'],
    features: [
      'Fleet management for vehicles and their status',
      'Shipment scheduling, assignment and tracking',
      'Driver profiles, routes and performance',
      'Live tracking of cargo and vehicles',
      'Reports and analytics dashboard',
    ],
    roadmap: ['Live GPS map with Socket.io', 'Route optimization', 'Invoices and PDF reports', 'Role-based access (admin, dispatcher, driver)'],
    tech: stack,
    architecture,
    accentColor: '#2563EB',
    image: transportImage,
    imageAlt: 'Transport Management System dashboard',
    githubUrl: 'https://github.com/temesgen5586-git/transport-management',
    demoUrl: null,
    liveUrl: null,
  },
];

export const projectCategories = ['All', 'Web App', 'Management System'] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 3): Project[] {
  return projects.filter((p) => p.slug !== slug).slice(0, count);
}
