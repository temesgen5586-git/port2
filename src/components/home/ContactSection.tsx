import { Send } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ContactForm } from '@/components/forms/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { profile } from '@/data/profile';

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="page-wrap scroll-mt-24 py-12 sm:py-16">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <ScrollReveal>
          <div className="relative">
            <p className="text-lg font-semibold text-cyan">Get in touch</p>
            <h2 id="contact-title" className="mt-1 text-3xl font-bold tracking-tight text-fg sm:text-4xl">Let&apos;s work together</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">Have a project in mind or want to collaborate? Feel free to reach out!</p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/20 text-brand"><Icon name="mail" size={18} /></span><a href={`mailto:${profile.email}`} className="break-all font-medium text-fg hover:text-cyan">{profile.email}</a></li>
              <li className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/20 text-brand"><Icon name="pin" size={18} /></span><span className="font-medium text-fg">{profile.location}</span></li>
            </ul>
            <SocialLinks className="mt-6" />
            <Send aria-hidden="true" size={96} strokeWidth={1.2} className="pointer-events-none absolute -bottom-4 right-0 hidden rotate-[-12deg] text-brand/25 sm:block lg:right-8" />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.05}><ContactForm /></ScrollReveal>
      </div>
    </section>
  );
}
