import { useState } from 'react';
import { publicAPI } from '../api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function CreateBlogComment({
  postId,
  parentId = null,
  onCommentAdded,
  buttonText = 'Post Comment',
}) {
  const [content, setContent] = useState('');
  const [guestName, setGuestName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user, loading: authLoading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.warn('Please write a comment');
      return;
    }

    if (!user && !guestName.trim()) {
      toast.warn('Please enter your name');
      return;
    }

    try {
      setSubmitting(true);

      await publicAPI.createPublicBlogComment({
        blog_post_id: postId,
        parent_id: parentId,
        content: content.trim(),
        guest_name: user ? undefined : guestName.trim(),
      });

      toast.success(
        parentId
          ? 'Reply submitted!'
          : 'Thank you! Your comment is awaiting moderation.'
      );

      setContent('');
      setGuestName('');
      if (onCommentAdded) onCommentAdded();
    } catch (err) {
      toast.error('Failed to submit comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Show a small loader while auth status is being checked
  if (authLoading) {
    return (
      <div className="text-center py-3">
        <div className="spinner-border spinner-border-sm text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={parentId ? 'mt-4' : 'mt-5'}>
      {/* Guest Name Field — only shown when not logged in */}
      {!user && (
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Your name *"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            required
          />
        </div>
      )}

      {/* Comment Textarea */}
      <div className="mb-3">
        <textarea
          className="form-control"
          rows={parentId ? 3 : 6}
          placeholder={parentId ? 'Write your reply...' : 'Share your thoughts...'}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>

      {/* Honeypot field (hidden from users, filled by bots) */}
      <input
        type="text"
        name="website"
        style={{ display: 'none' }}
        tabIndex="-1"
        autoComplete="off"
      />

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={submitting}
      >
        {submitting ? 'Submitting...' : buttonText}
      </button>

      {/* Moderation Note */}
      {!parentId && (
        <small className="text-muted d-block mt-3">
          All comments are moderated before appearing.
        </small>
      )}
    </form>
  );
}