import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getPostById, deletePost } from '../utils/blogRepository';
import { getAvatar } from '../utils/avatarFactory';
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
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return isoString;
  }
}

function BlogDetail({ session }) {
  const { postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loaded = getPostById(postId);
    if (loaded) {
      setPost(loaded);
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  }, [postId]);

  const isAuthorized =
    session &&
    post &&
    (session.username === post.author || session.role === 'admin');

  function handleDeleteConfirm() {
    if (!post) return;

    const result = deletePost(post.id, session);
    if (result.success) {
      setShowDeleteModal(false);
      navigate('/blogs');
    } else {
      setShowDeleteModal(false);
      setError(result.error || 'Failed to delete post.');
    }
  }

  if (notFound) {
    return (
      <div className="animate-fade-in">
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
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            }
            title="Post not found"
            message="The blog post you are looking for does not exist or may have been removed."
            actionLabel="Back to Blog"
            onAction={() => navigate('/blogs')}
          />
        </Card>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  const hasBeenUpdated =
    post.updatedAt && post.updatedAt !== post.createdAt;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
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

      <Card className="p-6 sm:p-10">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author & dates */}
        <div className="mt-6 flex items-center gap-3">
          <span
            className="flex items-center justify-center h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900/40 text-xl"
            aria-hidden="true"
          >
            {getAvatar('user')}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              {post.author}
            </span>
            <div className="flex items-center gap-2 text-xs text-foreground-muted">
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt)}
              </time>
              {hasBeenUpdated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{' '}
                    <time dateTime={post.updatedAt}>
                      {formatDate(post.updatedAt)}
                    </time>
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-border/50" />

        {/* Content */}
        <div className="prose prose-sm sm:prose-base max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>

        {/* Actions */}
        {isAuthorized && (
          <div className="flex items-center gap-3 mt-10 pt-6 border-t border-border/50">
            <Link to={`/blogs/${post.id}/edit`}>
              <Button variant="secondary" size="md">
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
                Edit Post
              </Button>
            </Link>
            <Button
              variant="danger"
              size="md"
              onClick={() => setShowDeleteModal(true)}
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
              Delete Post
            </Button>
          </div>
        )}
      </Card>

      {/* Back link */}
      <div className="mt-6">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-500 hover:text-primary-400 transition-colors duration-fast"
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
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to all posts
        </Link>
      </div>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Post"
        size="sm"
      >
        <p className="text-sm text-foreground-muted mb-6">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-foreground">
            &ldquo;{post.title}&rdquo;
          </span>
          ? This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDeleteModal(false)}
          >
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

BlogDetail.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default BlogDetail;
