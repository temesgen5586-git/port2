import type { Metadata } from 'next';
import { ContactForm } from '@/components/forms/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { profile } from '@/data/profile';

export const metadata: Metadata = { title: 'Contact', description: `Get in touch with ${profile.name}.`, alternates: { canonical: '/contact' } };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Let&apos;s build something <span className="gradient-text">together</span></>} description="Have a project in mind or want to collaborate? Send a message and I will reply as soon as I can." />
      <div className="page-wrap grid gap-6 py-6 sm:py-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <div className="surface p-4">
            <h2 className="mb-2 text-base font-bold text-fg">Direct contact</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3"><Icon name="mail" size={18} className="text-cyan" /><a href={`mailto:${profile.email}`} className="break-all text-fg hover:text-cyan">{profile.email}</a></li>
              <li className="flex items-center gap-3"><Icon name="pin" size={18} className="text-cyan" /><span className="text-muted">{profile.location}</span></li>
            </ul>
          </div>
          <div className="surface p-4"><h2 className="mb-2 text-base font-bold text-fg">Find me online</h2><SocialLinks /></div>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
