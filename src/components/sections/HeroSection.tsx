import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { profile } from '@/data/profile';
import { HeroVisual } from './HeroVisual';

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <svg aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-70 sm:h-56">
        <defs>
          <linearGradient id="hero-wave" x1="0" x2="1">
            <stop offset="0" stopColor="rgb(121 43 255)" stopOpacity=".0" />
            <stop offset=".35" stopColor="rgb(121 43 255)" stopOpacity=".55" />
            <stop offset=".75" stopColor="rgb(8 123 255)" stopOpacity=".6" />
            <stop offset="1" stopColor="rgb(18 216 245)" stopOpacity=".0" />
          </linearGradient>
        </defs>
        <path d="M0 150C220 70 420 210 700 140S1160 40 1440 120V220H0Z" fill="url(#hero-wave)" opacity=".35" />
        <path d="M0 150C220 70 420 210 700 140S1160 40 1440 120" fill="none" stroke="url(#hero-wave)" strokeWidth="2.5" />
      </svg>

      <div className="page-wrap relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ok/40 bg-ok/10 px-3 py-1 text-xs font-medium text-ok">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok shadow-[0_0_8px_rgb(var(--ok))]" />
            {profile.availability}
          </p>
          <h1 id="hero-title" className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-6xl xl:text-7xl">
            Hi, I&apos;m <span className="block">{profile.firstName} <span className="text-brand">Worku</span></span>
          </h1>
          <p className="mt-5 text-xl font-semibold text-fg sm:text-2xl">{profile.title}</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">View My Projects <Icon name="arrow" size={16} /></ButtonLink>
            <ButtonLink href="/contact" variant="ghost"><Icon name="mail" size={16} /> Contact Me</ButtonLink>
            <ButtonLink href={profile.resumeUrl} download variant="ghost">Download CV <Icon name="download" size={16} /></ButtonLink>
          </div>
          <SocialLinks className="mt-7" />
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
