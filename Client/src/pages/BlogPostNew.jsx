// src/components/BlogPost.jsx
import { useEffect, useState } from 'react';
import { publicAPI } from '../api';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import CreateBlogComment from '../pages/CreateBlogComment';
import Footer from '../components/Footer';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Track which threads are expanded by comment ID
  const [expandedThreads, setExpandedThreads] = useState(new Set());

  const fetchData = async () => {
    try {
      setLoading(true);
      const [postRes, commentsRes] = await Promise.all([
        publicAPI.getPublicBlogPost(slug),
        publicAPI.getPublicComments(slug),
      ]);
      setPost(postRes.data);
      setComments(commentsRes.data || []);
    } catch (err) {
      toast.error('Failed to load post or comments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [slug]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  // Optimistic comment/reply update
  const handleNewComment = (newComment, parentId = null) => {
    const optimisticComment = {
      ...newComment,
      id: Date.now(), // temporary ID
      author: { id: null, name: newComment.guest_name || 'You' },
      created_at: new Date().toISOString(),
      replies: [],
    };

    const updateTree = (list, targetParentId) =>
      list.map((c) => {
        if (c.id === targetParentId) {
          return {
            ...c,
            replies: [...(c.replies || []), optimisticComment],
          };
        }
        if (c.replies?.length > 0) {
          return {
            ...c,
            replies: updateTree(c.replies, targetParentId),
          };
        }
        return c;
      });

    if (parentId === null) {
      setComments([optimisticComment, ...comments]);
    } else {
      setComments(updateTree(comments, parentId));
      // Auto-expand parent thread
      setExpandedThreads((prev) => new Set([...prev, parentId]));
    }
  };

  const CommentItem = ({ comment, depth = 0 }) => {
    const replyCount = comment.replies?.length || 0;
    const hasReplies = replyCount > 0;
    const maxReplyDepth = 2;
    const canReply = depth <= maxReplyDepth;

    // Depth-based styling
    const bgClass =
      depth === 0
        ? 'bg-white border shadow-sm'
        : depth === 1
        ? 'bg-light border shadow-sm'
        : depth === 2
        ? 'bg-white bg-opacity-75 border shadow-sm'
        : 'bg-light bg-opacity-50 border';

    const isExpanded = expandedThreads.has(comment.id);

    const toggleReplies = () => {
      setExpandedThreads((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(comment.id)) newSet.delete(comment.id);
        else newSet.add(comment.id);
        return newSet;
      });
    };

    return (
      <div className={`mb-4 p-4 rounded-4 ${bgClass}`}>
        <div className="d-flex gap-3 mb-3">
          {/* Avatar */}
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}
          >
            {comment.author?.name?.charAt(0)?.toUpperCase() || '?'}
          </div>

          {/* Content */}
          <div className="flex-grow-1">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <strong className="d-block fs-5">{comment.author?.name || 'Anonymous'}</strong>
                <small className="text-muted">
                  {new Date(comment.created_at).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </small>
              </div>
            </div>

            <p className="mt-2 mb-3 text-break">{comment.content}</p>

            {/* Reply Form */}
            {canReply && (
              <div className="mt-3">
                <CreateBlogComment
                  postId={post.id}
                  parentId={comment.id}
                  onCommentAdded={(newComment) => handleNewComment(newComment, comment.id)}
                  buttonText="Reply"
                />
              </div>
            )}

            {/* Max depth message */}
            {!canReply && (
              <small className="text-muted fst-italic mt-3 d-block">
                Further replies are not allowed to keep threads readable.
              </small>
            )}

            {/* Replies Toggle */}
            {hasReplies && (
              <button
                onClick={toggleReplies}
                className="btn btn-link p-0 text-primary text-decoration-none small fw-medium mt-3"
              >
                {isExpanded ? 'Hide' : 'View'} {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
              </button>
            )}

            {/* Nested Replies */}
            {isExpanded && hasReplies && (
              <div className="mt-4 ps-4 border-start border-3 border-primary-subtle">
                {comment.replies.map((reply) => (
                  <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <section>
      <div className="container text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '4rem', height: '4rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="mt-4">Loading post...</h4>
      </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section>
      <div className="container text-center">
        <h3 className="mb-4">Post not found</h3>
        <Link to="/blog" className="btn btn-outline-primary btn-lg px-5">
          ← Back to Blog
        </Link>
      </div>
      </section>
    );
  }

  return (
    <>
      <section>
      {/* Featured Image + Header */}
      {post.featured_image && (
        <div className="position-relative mb-5 overflow-hidden" style={{ height: '60vh', minHeight: '400px' }}>
          <img
            src={post.featured_image}
            className="img-fluid w-100 h-100 object-fit-cover"
            alt={post.title}
          />
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-gradient opacity-50"></div>
          <div className="position-absolute bottom-0 start-0 p-5 text-white">
            <h1 className="display-3 fw-bold mb-3 text-shadow">{post.title}</h1>
            <p className="lead fs-4 opacity-90">
              By {post.author?.name || 'Team'} • {formatDate(post.published_at)}
            </p>
          </div>
        </div>
      )}

      <div className="container">
        <article className="row justify-content-center">
          <div className="col-lg-10 col-xl-9">
            {/* Excerpt */}
            {post.excerpt && (
              <p className="lead fs-3 text-muted mb-5 text-center fst-italic">
                {post.excerpt}
              </p>
            )}

            {/* Main Content */}
            <div
              className="blog-content fs-5 lh-lg mb-5"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Back Button */}
            <div className="text-center my-5">
              <Link to="/blog" className="btn btn-outline-primary btn-lg px-5 py-3">
                ← Back to Blog
              </Link>
            </div>

            {/* Comments Section */}
            <div className="border-top pt-5 mt-5">
              <h2 className="mb-4 fw-bold text-center">Comments ({comments.length})</h2>

              {/* New Comment Form */}
              <div className="card shadow-sm border-0 mb-5">
                <div className="card-body p-4">
                  <CreateBlogComment
                    postId={post.id}
                    onCommentAdded={(newComment) => handleNewComment(newComment, null)}
                  />
                </div>
              </div>

              {comments.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted fs-4">No comments yet. Be the first to comment!</p>
                </div>
              ) : (
                <div className="mt-5">
                  {comments.map((comment) => (
                    <CommentItem key={comment.id} comment={comment} depth={0} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
      </section>

      <Footer />
    </>
  );
}