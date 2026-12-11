import { Badge } from './Badge';

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-[-6rem] h-64 w-64 rounded-full bg-violet/20 blur-3xl" />
      <div className="page-wrap relative py-12 sm:py-16">
        <Badge className="mb-4">{eyebrow}</Badge>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-fg sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      </div>
    </div>
  );
}
