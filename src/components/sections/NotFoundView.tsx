import { ArrowLeft } from 'lucide-react';
import { personalData } from '../../data/personal';

export function NotFoundView() {
  return (
    <main
      id="main-content"
      className="flex min-h-[75dvh] flex-col items-center justify-center px-5 py-20 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-deep">404 Error</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold text-charcoal sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you’re looking for doesn’t exist on {personalData.displayName}’s portfolio. Let’s
        head back to the main showcase.
      </p>
      <a
        href="/"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-sm font-medium text-[var(--btn-primary-text)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </a>
    </main>
  );
}
