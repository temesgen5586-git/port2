import type { Metadata } from 'next';
import Image from 'next/image';
import profileImage from '@/assets/images/profile.jpg';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { profile } from '@/data/profile';

export const metadata: Metadata = { title: 'About', description: `About ${profile.name}: biography, software development journey, interests and goals.`, alternates: { canonical: '/about' } };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About me" title={<>Software engineer, <span className="gradient-text">builder</span>, lifelong learner.</>} description={profile.intro} />
      <div className="page-wrap grid gap-10 py-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative mx-auto max-w-xs">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.2rem] bg-brand-gradient opacity-35 blur-2xl" />
            <Image src={profileImage} alt={`Portrait of ${profile.name}`} priority sizes="(min-width:1024px) 320px, 80vw" className="relative aspect-[4/5] w-full rounded-[2rem] border border-line object-cover object-top" />
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Personal traits">
            {profile.traits.map((t) => <li key={t} className="rounded-full border border-line bg-card/60 px-3 py-1 text-xs font-medium text-fg">{t}</li>)}
          </ul>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted"><Icon name="pin" size={14} /> {profile.location}</p>
          <div className="mt-5 flex flex-col gap-3"><ButtonLink href="/contact">Let&apos;s work together</ButtonLink><ButtonLink href={profile.resumeUrl} download variant="ghost"><Icon name="download" size={16} /> Download CV</ButtonLink></div>
        </aside>

        <div className="space-y-12">
          <ScrollReveal>
            <section aria-labelledby="bio">
              <h2 id="bio" className="mb-4 text-2xl font-bold text-fg">Biography</h2>
              <div className="space-y-4 text-base leading-relaxed text-muted">{profile.bio.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section aria-labelledby="journey">
              <h2 id="journey" className="mb-6 text-2xl font-bold text-fg">My development journey</h2>
              <ol className="relative space-y-6 border-l border-line pl-6">
                {profile.journey.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span aria-hidden="true" className="absolute -left-[2.15rem] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient text-[11px] font-bold text-white">{i + 1}</span>
                    <h3 className="font-semibold text-fg">{step.title}</h3>
                    <p className="text-sm text-muted">{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section aria-labelledby="build" className="grid gap-5 md:grid-cols-2">
              <div className="surface p-5"><h2 id="build" className="mb-3 text-lg font-bold text-fg">What I build</h2><ul className="space-y-2 text-sm text-muted">{profile.whatIBuild.map((i) => <li key={i} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />{i}</li>)}</ul></div>
              <div className="surface p-5"><h2 className="mb-3 text-lg font-bold text-fg">Right now</h2><dl className="space-y-2 text-sm">{profile.currently.map((c) => <div key={c.label}><dt className="inline font-semibold text-fg">{c.label}: </dt><dd className="inline text-muted">{c.value}</dd></div>)}</dl></div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section aria-labelledby="interests">
              <h2 id="interests" className="mb-3 text-2xl font-bold text-fg">Interests</h2>
              <ul className="flex flex-wrap gap-2">{profile.interests.map((i) => <li key={i} className="rounded-full bg-violet/15 px-3 py-1.5 text-sm text-fg">{i}</li>)}</ul>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
