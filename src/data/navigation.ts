import type { NavigationItem } from '@/types/portfolio';

export const navigation: readonly NavigationItem[] = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/about', label: 'About', icon: 'user' },
  { href: '/skills', label: 'Skills', icon: 'layers' },
  { href: '/projects', label: 'Projects', icon: 'folder' },
  { href: '/experience', label: 'Experience', icon: 'briefcase' },
  { href: '/education', label: 'Education', icon: 'graduation' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
];
