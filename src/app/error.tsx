'use client';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page-wrap flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-bold text-fg">Something went wrong</h1>
      <p className="max-w-md text-muted">An unexpected error occurred. You can try again.</p>
      <button type="button" onClick={reset} className="btn-primary">Try again</button>
    </div>
  );
}
