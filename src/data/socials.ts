import type { SocialLink } from '@/types/portfolio';
import { profile } from './profile';

export const socials: readonly SocialLink[] = [
  { platform: 'github', label: 'GitHub', href: 'https://github.com/temesgen5586-git' },
  { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/temesgen-worku-5586temu/' },
  { platform: 'telegram', label: 'Telegram', href: 'https://t.me/temu55860' },
  { platform: 'facebook', label: 'Facebook', href: 'https://facebook.com/shegaw.worku' },
  { platform: 'instagram', label: 'Instagram', href: 'https://instagram.com/temu55860' },
  { platform: 'email', label: 'Email', href: `mailto:${profile.email}` },
];
