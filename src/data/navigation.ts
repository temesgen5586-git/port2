import type { NavigationItem } from '@/types/portfolio';

export const navigation: readonly NavigationItem[] = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/about', label: 'About', icon: 'user' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
  { href: '/experience', label: 'Experience', icon: 'briefcase' },
  { href: '/projects', label: 'Projects', icon: 'folder' },
  { href: '/skills', label: 'Skills', icon: 'layers' },
  { href: '/education', label: 'Education', icon: 'graduation' },
];
