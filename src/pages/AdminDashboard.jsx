import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getAllPosts } from '../utils/blogRepository.js';
import { getUsers } from '../utils/userStore.js';
import { Card } from '../components/shared/Card.jsx';
import { Button } from '../components/shared/Button.jsx';
import { EmptyState } from '../components/shared/EmptyState.jsx';

/**
 * Computes the count of posts created within the last 7 days.
 * @param {Array<Object>} posts - Array of post objects with createdAt ISO strings.
 * @returns {number} Count of recent posts.
 */
function countRecentPosts(posts) {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return posts.filter((p) => {
    try {
      return new Date(p.createdAt) >= sevenDaysAgo;
    } catch {
      return false;
    }
  }).length;
}

/**
 * Formats an ISO date string to a readable locale date.
 * @param {string} isoString - ISO 8601 date string.
 * @returns {string} Formatted date string.
 */
function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Unknown date';
  }
}

const kpiCards = [
  {
    key: 'totalPosts',
    label: 'Total Posts',
    gradient: 'from-primary-600 to-primary-400',
    borderGradient: 'from-primary-500/50 to-primary-300/30',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    key: 'totalUsers',
    label: 'Total Users',
    gradient: 'from-secondary-600 to-secondary-400',
    borderGradient: 'from-secondary-500/50 to-secondary-300/30',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    key: 'recentPosts',
    label: 'Recent Posts (7d)',
    gradient: 'from-primary-500 to-secondary-500',
    borderGradient: 'from-primary-400/50 to-secondary-400/30',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

function AdminDashboard({ session }) {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    try {
      const allPosts = getAllPosts();
      setPosts(Array.isArray(allPosts) ? allPosts : []);
    } catch {
      setPosts([]);
    }

    try {
      const allUsers = getUsers();
      setUsers(Array.isArray(allUsers) ? allUsers : []);
    } catch {
      setUsers([]);
    }
  }, []);

  const stats = {
    totalPosts: posts.length,
    totalUsers: users.length,
    recentPosts: countRecentPosts(posts),
  };

  const recentFivePosts = [...posts]
    .sort((a, b) => {
      try {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } catch {
        return 0;
      }
    })
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-foreground-muted">
          Welcome back, {session?.username || 'Admin'}. Here&apos;s an overview of your platform.
        </p>
      </div>

      {/* KPI Stats */}
      <section aria-label="Platform statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpiCards.map((card) => (
            <div key={card.key} className="relative group">
              {/* Gradient border accent */}
              <div
                className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${card.borderGradient} opacity-60 group-hover:opacity-100 transition-opacity duration-normal`}
                aria-hidden="true"
              />
              <Card className="relative p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-lg`}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">
                      {stats[card.key]}
                    </p>
                    <p className="text-sm text-foreground-muted font-medium">
                      {card.label}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section aria-label="Recent posts">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Recent Posts
          </h2>

          {recentFivePosts.length === 0 ? (
            <EmptyState
              icon={
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              }
              title="No posts yet"
              message="Create your first blog post to get started."
            />
          ) : (
            <div className="divide-y divide-border/50">
              {recentFivePosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0 group/row"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/blogs/${post.id}`}
                      className="text-sm font-semibold text-foreground hover:text-primary-500 transition-colors duration-fast no-underline hover:no-underline"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-foreground-muted mt-0.5">
                      by {post.author} &middot; {formatDate(post.createdAt)}
                    </p>
                  </div>
                  <Link
                    to={`/blogs/${post.id}`}
                    className="ml-4 flex-shrink-0 text-foreground-muted hover:text-primary-500 transition-colors duration-fast"
                    aria-label={`View post: ${post.title}`}
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </section>

      {/* Quick Actions */}
      <section aria-label="Quick actions">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/blogs/new" className="no-underline hover:no-underline">
              <Button variant="primary" size="md">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Create New Post
              </Button>
            </Link>
            <Link to="/users" className="no-underline hover:no-underline">
              <Button variant="secondary" size="md">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
                Manage Users
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

AdminDashboard.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default AdminDashboard;
