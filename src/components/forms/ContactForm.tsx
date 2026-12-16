'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CONTACT_LIMITS, contactSchema, type ContactFormValues } from '@/lib/contact-schema';
import { cn } from '@/lib/cn';

type Status = { kind: 'idle' } | { kind: 'success'; message: string } | { kind: 'error'; message: string };

const fieldClass = 'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40 aria-[invalid=true]:border-red-500';

export function ContactForm() {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), mode: 'onTouched', defaultValues: { name: '', email: '', subject: '', message: '' } });

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ kind: 'idle' });
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    const website = (form?.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '';
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, website, startedAt: startedAt.current }) });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Partial<Record<keyof ContactFormValues, string>> };
      if (response.ok && data.ok) {
        setStatus({ kind: 'success', message: data.message ?? 'Message sent.' });
        reset();
        startedAt.current = Date.now();
        return;
      }
      if (data.errors) for (const [field, message] of Object.entries(data.errors)) setError(field as keyof ContactFormValues, { message });
      setStatus({ kind: 'error', message: data.message ?? 'Something went wrong. Please try again or email me directly.' });
    } catch {
      setStatus({ kind: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  });

  const field = ({ name, label, type = 'text', placeholder, autoComplete }: { name: keyof ContactFormValues; label: string; type?: string; placeholder: string; autoComplete?: string }) => (
    <div key={name}>
      <label htmlFor={`cf-${name}`} className="mb-1.5 block text-sm font-medium text-fg">{label}</label>
      <input id={`cf-${name}`} type={type} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={errors[name] ? 'true' : 'false'} aria-describedby={errors[name] ? `cf-${name}-error` : undefined} className={fieldClass} {...register(name)} />
      {errors[name] && <p id={`cf-${name}-error`} role="alert" className="mt-1.5 text-xs text-red-500">{errors[name]?.message}</p>}
    </div>
  );

  return (
    <form id="contact-form" onSubmit={onSubmit} noValidate className="surface space-y-3 p-4 sm:p-5" aria-label="Contact form">
      <div className="grid gap-3 sm:grid-cols-2">
        {field({ name: 'name', label: 'Name', placeholder: 'Your name', autoComplete: 'name' })}
        {field({ name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' })}
      </div>
      {field({ name: 'subject', label: 'Subject', placeholder: 'What is this about?' })}
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-fg">Message</label>
        <textarea id="cf-message" rows={4} maxLength={CONTACT_LIMITS.messageMax + 200} placeholder="Tell me about your project or idea…" aria-invalid={errors.message ? 'true' : 'false'} aria-describedby={errors.message ? 'cf-message-error' : undefined} className={cn(fieldClass, 'resize-y')} {...register('message')} />
        {errors.message && <p id="cf-message-error" role="alert" className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>}
      </div>
      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
        {isSubmitting ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <><Send size={16} aria-hidden="true" /> Send message</>}
      </button>
      <div aria-live="polite">
        {status.kind === 'success' && <p role="status" className="flex items-start gap-2 rounded-xl border border-ok/40 bg-ok/10 p-3 text-sm text-ok"><CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{status.message}</p>}
        {status.kind === 'error' && <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-500"><TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{status.message}</p>}
      </div>
    </form>
  );
}
