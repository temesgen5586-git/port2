import { CircleCheck, Code2, GraduationCap, MapPin, Quote } from 'lucide-react';
import Image from 'next/image';
import profileImage from '@/assets/images/profile.jpg';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { education } from '@/data/education';
import { profile } from '@/data/profile';

const facts = [
  { icon: MapPin, label: 'Location', value: profile.location, tone: 'text-brand bg-brand/15' },
  { icon: GraduationCap, label: 'Education', value: education.institution, tone: 'text-violet bg-violet/15' },
  { icon: CircleCheck, label: 'Availability', value: profile.availability, tone: 'text-ok bg-ok/15' },
] as const;

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="page-wrap scroll-mt-24 py-12 sm:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,22rem)_1fr_minmax(0,22rem)] lg:gap-10">
        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-brand-gradient opacity-35 blur-2xl" />
          <Image src={profileImage} alt={`Portrait of ${profile.name}, at work`} sizes="(min-width:1024px) 352px, 80vw" className="relative aspect-[4/4.4] w-full rounded-[1.75rem] border border-brand/40 object-cover object-[50%_18%]" />
          <span aria-hidden="true" className="absolute -left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-brand/50 bg-bg2 text-brand shadow-glow"><Code2 size={22} /></span>
          <span className="absolute -bottom-4 right-4 rounded-2xl border border-line bg-bg2/95 px-4 py-2 text-sm font-semibold text-fg backdrop-blur">Full-Stack Developer</span>
        </div>

        <div>
          <p className="eyebrow">About Me</p>
          <h2 id="about-title" className="mt-3 text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">Software engineer, builder, lifelong learner.</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{profile.bio[0]}</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{profile.bio[1]}</p>
          <ButtonLink href="/about" className="mt-6">Learn More <Icon name="arrow" size={16} /></ButtonLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <ul className="grid gap-3">
            {facts.map(({ icon: IconCmp, label, value, tone }) => (
              <li key={label} className="glass-tile flex items-center gap-4 p-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}><IconCmp size={22} aria-hidden="true" /></span>
                <div className="min-w-0"><p className="text-xs text-muted">{label}</p><p className="truncate text-sm font-semibold text-fg">{value}</p></div>
              </li>
            ))}
          </ul>
          <figure className="relative overflow-hidden rounded-2xl border border-brand/40 bg-gradient-to-br from-brand/25 via-card/70 to-violet/25 p-5 shadow-card">
            <Quote size={26} className="text-cyan" aria-hidden="true" />
            <blockquote className="mt-2 text-lg font-semibold leading-snug text-fg">{profile.tagline}</blockquote>
            <figcaption className="mt-3 font-serif text-sm italic text-muted">{profile.name}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
