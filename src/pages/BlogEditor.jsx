import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getPostById, createPost, updatePost } from '../utils/blogRepository';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { FormField } from '../components/shared/FormField';
import { Alert } from '../components/shared/Alert';

const TITLE_MAX = 100;
const CONTENT_MAX = 5000;

function BlogEditor({ session }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(postId);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditMode) return;

    const post = getPostById(postId);
    if (!post) {
      navigate('/blogs', { replace: true });
      return;
    }

    if (
      session &&
      post.author !== session.username &&
      session.role !== 'admin'
    ) {
      navigate('/blogs', { replace: true });
      return;
    }

    setTitle(post.title);
    setContent(post.content);
  }, [postId, isEditMode, navigate, session]);

  function validate() {
    const errors = {};

    if (!title.trim()) {
      errors.title = 'Title is required.';
    } else if (title.length > TITLE_MAX) {
      errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;
    }

    if (!content.trim()) {
      errors.content = 'Content is required.';
    } else if (content.length > CONTENT_MAX) {
      errors.content = `Content must be ${CONTENT_MAX} characters or fewer.`;
    }

    return errors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);

    try {
      const postData = { title: title.trim(), content };
      let result;

      if (isEditMode) {
        result = updatePost(postId, postData, session);
      } else {
        result = createPost(postData, session);
      }

      if (result.success) {
        navigate('/blogs');
      } else {
        setError(result.error || 'An unexpected error occurred.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleTitleChange(e) {
    setTitle(e.target.value);
    if (fieldErrors.title) {
      setFieldErrors((prev) => ({ ...prev, title: undefined }));
    }
  }

  function handleContentChange(e) {
    setContent(e.target.value);
    if (fieldErrors.content) {
      setFieldErrors((prev) => ({ ...prev, content: undefined }));
    }
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
          {isEditMode ? 'Edit Post' : 'Write New Post'}
        </h1>
        <p className="mt-1 text-foreground-muted text-sm">
          {isEditMode
            ? 'Update your blog post below'
            : 'Share your thoughts with the community'}
        </p>
      </div>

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

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-6">
            {/* Title field */}
            <div>
              <FormField
                label="Title"
                name="title"
                value={title}
                onChange={handleTitleChange}
                error={fieldErrors.title}
                required
                placeholder="Enter your post title"
                disabled={submitting}
              />
              <p className="mt-1.5 text-xs text-foreground-muted text-right">
                <span
                  className={
                    title.length > TITLE_MAX
                      ? 'text-error font-medium'
                      : ''
                  }
                >
                  {title.length}
                </span>
                {' / '}
                {TITLE_MAX}
              </p>
            </div>

            {/* Content field */}
            <div>
              <FormField
                label="Content"
                name="content"
                as="textarea"
                value={content}
                onChange={handleContentChange}
                error={fieldErrors.content}
                required
                placeholder="Write your blog post content here…"
                disabled={submitting}
              />
              <p className="mt-1.5 text-xs text-foreground-muted text-right">
                <span
                  className={
                    content.length > CONTENT_MAX
                      ? 'text-error font-medium'
                      : ''
                  }
                >
                  {content.length}
                </span>
                {' / '}
                {CONTENT_MAX}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-border/50">
            <Button
              variant="ghost"
              size="md"
              onClick={() => navigate('/blogs')}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              loading={submitting}
              disabled={submitting}
            >
              {isEditMode ? 'Update Post' : 'Publish Post'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

BlogEditor.propTypes = {
  session: PropTypes.shape({
    username: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default BlogEditor;
