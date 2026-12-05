import { Link, useLocation } from 'react-router-dom';
import { Page } from '@/components/Section';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <Page>
      <div className="flex min-h-[60vh] flex-col justify-center">
        <p className="eyebrow mb-4">
          <span className="text-primary">404</span> / Not found
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          This route doesn’t resolve.
        </h1>
        <p className="mt-4 font-mono text-sm text-muted-foreground">
          GET <span className="text-foreground">{pathname}</span> → 404
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </Page>
  );
}
