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

      const response = await publicAPI.createPublicBlogComment({
        blog_post_id: postId,
        parent_id: parentId,
        content: content.trim(),
        guest_name: user ? undefined : guestName.trim(),
      });

      // Extract the new comment from response (adjust based on your actual response structure)
      const newComment = response.data.comment || response.data;

      toast.success(
        parentId
          ? 'Reply submitted!'
          : 'Thank you! Your comment is awaiting moderation.'
      );

      // Reset form
      setContent('');
      setGuestName('');

      // Pass the new comment back to parent for optimistic update
      if (onCommentAdded && newComment) {
        onCommentAdded(newComment, parentId);
      }
    } catch (err) {
      toast.error('Failed to submit comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Show loader while checking auth status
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
      {/* Guest Name Field — only for non-logged-in users */}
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

      {/* Comment Content */}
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

      {/* Honeypot spam protection */}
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