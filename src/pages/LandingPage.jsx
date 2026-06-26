import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getAllPosts } from '../utils/blogRepository';
import { Card } from '../components/shared/Card';
import { EmptyState } from '../components/shared/EmptyState';

const FEATURES = [
  {
    title: 'Easy Writing',
    description:
      'A clean, distraction-free editor that lets you focus on what matters — your words.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      </svg>
    ),
  },
  {
    title: 'Role-Based Access',
    description:
      'Admins, editors, and readers — everyone gets the right level of control, automatically.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'Instant Publishing',
    description:
      'Hit publish and your post is live. No waiting, no approval queues — just instant reach.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
];

/**
 * Formats an ISO date string into a human-readable format.
 * @param {string} isoString
 * @returns {string}
 */
function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

/**
 * Truncates text to a maximum length and appends an ellipsis.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
function truncateText(text, maxLength) {
  if (!text || text.length <= maxLength) {
    return text || '';
  }
  return text.slice(0, maxLength) + '...';
}

function FeatureCard({ feature }) {
  return (
    <Card className="p-6 text-center" hoverable>
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600/10 to-secondary-500/10 text-primary-500">
        {feature.icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-foreground">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-foreground-muted">
        {feature.description}
      </p>
    </Card>
  );
}

FeatureCard.propTypes = {
  feature: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    icon: PropTypes.node.isRequired,
  }).isRequired,
};

function PostCard({ post }) {
  return (
    <Link to={`/blogs/${post.id}`} className="block group">
      <Card className="p-6 h-full" hoverable>
        <h3 className="mb-2 text-lg font-bold text-foreground group-hover:text-primary-500 transition-colors duration-normal">
          {post.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-foreground-muted">
          {truncateText(post.content, 150)}
        </p>
        <div className="flex items-center justify-between text-xs text-foreground-muted">
          <span className="font-medium">{post.author}</span>
          <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
        </div>
      </Card>
    </Link>
  );
}

PostCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string,
    author: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
};

export default function LandingPage() {
  const [latestPosts, setLatestPosts] = useState([]);

  useEffect(() => {
    try {
      const posts = getAllPosts();
      const sorted = [...posts].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setLatestPosts(sorted.slice(0, 3));
    } catch {
      setLatestPosts([]);
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-secondary-500 px-6 py-24 text-center text-white sm:py-32 lg:py-40">
        {/* Decorative glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-3xl motion-safe:animate-fade-in">
          <h1
            className="mb-6 font-extrabold leading-tight tracking-tight text-[clamp(2.25rem,5vw+1rem,4.5rem)]"
          >
            Share Your Stories with the World
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            A modern blogging platform where your ideas find their audience.
            Write, publish, and connect — all in one place.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-base font-semibold text-primary-600 shadow-lg transition-all duration-normal ease-spring hover:shadow-xl hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600 outline-none"
            >
              Get Started
            </Link>
            <Link
              to="/blogs"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur transition-all duration-normal ease-spring hover:bg-white/20 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600 outline-none"
            >
              Browse Posts
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="bg-background px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Everything You Need
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-foreground-muted">
            Powerful features designed to make blogging effortless and enjoyable.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Posts Section ── */}
      <section className="bg-surface px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Latest Posts
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-foreground-muted">
            Discover fresh stories from our community of writers.
          </p>

          {latestPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latestPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              <div className="mt-12 text-center">
                <Link
                  to="/blogs"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-secondary-500 px-7 py-3 text-base font-semibold text-white shadow-lg transition-all duration-normal ease-spring hover:shadow-xl hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background outline-none"
                >
                  View All Posts
                </Link>
              </div>
            </>
          ) : (
            <EmptyState
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-12 w-12"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              }
              title="No Posts Yet"
              message="No posts yet. Be the first to share your story!"
            />
          )}
        </div>
      </section>
    </div>
  );
}

LandingPage.propTypes = {};
