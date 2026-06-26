import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getAllPosts, deletePost } from '../utils/blogRepository';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Modal } from '../components/shared/Modal';
import { EmptyState } from '../components/shared/EmptyState';
import { Alert } from '../components/shared/Alert';

/**
 * Formats an ISO date string to a human-readable format.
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
    return isoString;
  }
}

/**
 * Truncates text to a maximum length, appending an ellipsis if needed.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
function truncateText(text, maxLength) {
  if (!text || text.length <= maxLength) return text || '';
  return text.slice(0, maxLength) + '…';
}

/**
 * Checks whether the session user is authorized to manage a post.
 * @param {Object} session
 * @param {Object} post
 * @returns {boolean}
 */
function isAuthorized(session, post) {
  if (!session) return false;
  return session.username === post.author || session.role === 'admin';
}

function BlogList({ session }) {
  const [posts, setPosts] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setPosts(getAllPosts());
  }, []);

  function handleDeleteClick(post) {
    setDeleteTarget(post);
  }

  function handleDeleteConfirm() {
    if (!deleteTarget) return;

    const result = deletePost(deleteTarget.id, session);
    if (result.success) {
      setPosts(getAllPosts());
      setDeleteTarget(null);
      setError('');
    } else {
      setDeleteTarget(null);
      setError(result.error || 'Failed to delete post.');
    }
  }

  function handleDeleteCancel() {
    setDeleteTarget(null);
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
            Blog Posts
          </h1>
          <p className="mt-1 text-foreground-muted text-sm">
            Explore the latest articles and stories
          </p>
        </div>
        <Link to="/blogs/new">
          <Button variant="primary" size="md">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Write New Post
          </Button>
        </Link>
      </div>

      {/* Error alert */}
      {error && (
        <div className="mb-6">
          <Alert
            variant="error"
            title="Error"
            message={error}
            dismissible
            onDismiss={() => setError('')}
          />
        </div>
      )}

      {/* Posts grid or empty state */}
      {posts.length === 0 ? (
        <Card className="p-6">
          <EmptyState
            icon={
              <svg
                className="h-12 w-12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            }
            title="No posts yet"
            message="Be the first to share your thoughts. Click the button above to write a new post."
            actionLabel="Write New Post"
            onAction={() => navigate('/blogs/new')}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card
              key={post.id}
              hoverable
              className="flex flex-col p-0 overflow-hidden"
            >
              <div className="flex-1 p-6">
                {/* Title */}
                <Link
                  to={`/blogs/${post.id}`}
                  className="block text-lg font-bold text-foreground hover:text-primary-500 transition-colors duration-fast line-clamp-2"
                >
                  {post.title}
                </Link>

                {/* Meta */}
                <div className="mt-2 flex items-center gap-2 text-xs text-foreground-muted">
                  <span className="font-medium">{post.author}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.createdAt}>
                    {formatDate(post.createdAt)}
                  </time>
                </div>

                {/* Truncated content */}
                <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
                  {truncateText(post.content, 150)}
                </p>
              </div>

              {/* Actions */}
              {isAuthorized(session, post) && (
                <div className="flex items-center gap-2 px-6 pb-5 pt-0">
                  <Link to={`/blogs/${post.id}/edit`}>
                    <Button variant="ghost" size="sm">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteClick(post)}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                    Delete
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={handleDeleteCancel}
        title="Delete Post"
        size="sm"
      >
        <p className="text-sm text-foreground-muted mb-6">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-foreground">
            &ldquo;{deleteTarget?.title}&rdquo;
          </span>
          ? This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" size="sm" onClick={handleDeleteCancel}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

BlogList.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default BlogList;
