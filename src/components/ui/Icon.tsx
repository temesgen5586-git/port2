import { ArrowRight, ArrowUpRight, Briefcase, Download, ExternalLink, Facebook, Folder, GraduationCap, Github, Home, Instagram, Layers, Linkedin, Mail, MapPin, Send, User } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const icons = {
  home: Home,
  user: User,
  layers: Layers,
  folder: Folder,
  briefcase: Briefcase,
  graduation: GraduationCap,
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  telegram: Send,
  email: Mail,
  download: Download,
  arrow: ArrowRight,
  arrowUp: ArrowUpRight,
  external: ExternalLink,
  pin: MapPin,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = icons[name as IconName] ?? Layers;
  return <Component aria-hidden="true" {...props} />;
}
