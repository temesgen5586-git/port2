import type { Metadata } from 'next';
import { AboutSection } from '@/components/home/AboutSection';
import { ContactSection } from '@/components/home/ContactSection';
import { JourneySection } from '@/components/home/JourneySection';
import { SkillsSection } from '@/components/home/SkillsSection';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { HeroSection } from '@/components/sections/HeroSection';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: { absolute: `${profile.name} | ${profile.title}` },
  description: profile.intro,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjects />
      <JourneySection />
      <ContactSection />
    </>
  );
}
