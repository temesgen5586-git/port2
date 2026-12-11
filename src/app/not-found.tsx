import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="page-wrap flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="gradient-text text-7xl font-extrabold">404</p>
      <h1 className="text-2xl font-bold text-fg">Page not found</h1>
      <p className="max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
