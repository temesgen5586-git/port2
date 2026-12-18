import { CircleCheck, GraduationCap, MapPin, Quote } from 'lucide-react';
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
    <section id="about" aria-labelledby="about-title" className="page-wrap scroll-mt-24 py-8 sm:py-10">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">About Me</p>
          <h2 id="about-title" className="mt-2 text-2xl font-bold leading-tight tracking-tight text-fg sm:text-3xl">Software engineer, builder, lifelong learner.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{profile.bio[0]}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{profile.bio[1]}</p>
          <ButtonLink href="/about" className="mt-4">Learn More <Icon name="arrow" size={16} /></ButtonLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <ul className="grid gap-2">
            {facts.map(({ icon: IconCmp, label, value, tone }) => (
              <li key={label} className="glass-tile flex items-center gap-3 p-3">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone}`}><IconCmp size={19} aria-hidden="true" /></span>
                <div className="min-w-0"><p className="text-xs text-muted">{label}</p><p className="truncate text-sm font-semibold text-fg">{value}</p></div>
              </li>
            ))}
          </ul>
          <figure className="relative overflow-hidden rounded-2xl border border-brand/40 bg-gradient-to-br from-brand/25 via-card/70 to-violet/25 p-4 shadow-card">
            <Quote size={22} className="text-cyan" aria-hidden="true" />
            <blockquote className="mt-1 text-base font-semibold leading-snug text-fg">{profile.tagline}</blockquote>
            <figcaption className="mt-2 font-serif text-sm italic text-muted">{profile.name}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
