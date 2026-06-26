import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border/50 transition-colors duration-normal">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          {/* Navigation links */}
          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-foreground-muted hover:text-foreground transition-colors duration-fast no-underline"
            >
              Home
            </Link>
            <Link
              to="/blogs"
              className="text-sm font-medium text-foreground-muted hover:text-foreground transition-colors duration-fast no-underline"
            >
              Blogs
            </Link>
            <Link
              to="/login"
              className="text-sm font-medium text-foreground-muted hover:text-foreground transition-colors duration-fast no-underline"
            >
              Login
            </Link>
          </nav>

          {/* Copyright & proprietary */}
          <div className="flex flex-col items-center gap-1 sm:items-end">
            <p className="text-sm text-foreground-muted">
              &copy; 2024 BlogSphere. All rights reserved.
            </p>
            <p className="text-xs text-foreground-muted/70">
              Private and Proprietary
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
