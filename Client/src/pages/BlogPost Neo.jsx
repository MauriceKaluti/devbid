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

  // Optimistic update — adds new comment/reply and preserves expanded state
  const handleNewComment = (newComment, parentId = null) => {
    const optimisticComment = {
      ...newComment,
      id: Date.now(),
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
      // Auto-expand the parent thread if it wasn't already
      setExpandedThreads((prev) => new Set(prev).add(parentId));
    }
  };

  const CommentItem = ({ comment, depth = 0 }) => {
    const replyCount = comment.replies?.length || 0;
    const hasReplies = replyCount > 0;

    const maxReplyDepth = 2;
    const canReply = depth <= maxReplyDepth;

    const bgClass =
      depth === 0
        ? 'bg-white'
        : depth === 1
        ? 'bg-light'
        : depth === 2
        ? 'bg-secondary bg-opacity-10'
        : 'bg-secondary bg-opacity-25';

    const isExpanded = expandedThreads.has(comment.id);

    const toggleReplies = () => {
      setExpandedThreads((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(comment.id)) {
          newSet.delete(comment.id);
        } else {
          newSet.add(comment.id);
        }
        return newSet;
      });
    };

    return (
 
      <div className={`mb-4 rounded-3 ${bgClass} shadow-sm border`}>
          {/* Header */}
          <div className="d-flex align-items-center gap-3 mb-3">
            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: '38px', height: '38px', fontSize: '1rem' }}
            >
              {comment.author?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div>
              <strong className="fs-6 d-block">{comment.author?.name || 'Anonymous'}</strong>
              <small className="text-muted">
                {new Date(comment.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </small>
            </div>
          </div>

          {/* Content */}
          <p className="mb-4 text-break">{comment.content}</p>

          {/* Reply Form */}
          {canReply && (
            <div className="mb-4">
              <CreateBlogComment
                postId={post.id}
                parentId={comment.id}
                onCommentAdded={(newComment) => handleNewComment(newComment, comment.id)}
                buttonText="Reply"
              />
            </div>
          )}

          {/* Disabled reply message */}
          {!canReply && (
            <small className="text-muted d-block mb-4">
              Further replies are not allowed to keep threads readable.
            </small>
          )}

          {/* Replies Toggle */}
          {hasReplies && (
            <button
              onClick={toggleReplies}
              className="btn btn-link p-0 text-primary text-decoration-none small fw-medium mb-3"
            >
              {isExpanded ? '↑ Hide' : '↓ View'} {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
            </button>
          )}

          {/* Nested Replies */}
          {isExpanded && hasReplies && (
            <div className="mt-3">
              {comment.replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )};
      </div>
 
    );
  };

  if (loading) {
    return (
 
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
 
    );
  }

  if (!post) {
    return (
   
        <div className="container text-center">
          <h4>Post not found</h4>
          <Link to="/blog" className="btn btn-outline-primary mt-3">
            ← Back to Blog
          </Link>
        </div>
  
    );
  }

  return (
    <>
      <section>
        <article className="container-fluid">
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

          <header className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3">{post.title}</h1>
            <p className="text-muted fs-5">
              By {post.author?.name || 'Team'} • {formatDate(post.published_at)}
            </p>
          </header>

          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-8">
              {post.excerpt && <p className="lead fs-4 text-muted mb-5">{post.excerpt}</p>}
              <div
                className="content prose prose-lg max-w-none mb-5"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </div>

          <div className="text-center mt-5 mb-5">
            <Link to="/blog" className="btn btn-outline-primary btn-lg px-5">
              ← Back to Blog
            </Link>
          </div>

          {/* Comments Section */}
          <div className="border-top pt-5 mt-5">
            <h3 className="mb-4">Comments ({comments.length})</h3>

            <CreateBlogComment
              postId={post.id}
              onCommentAdded={(newComment) => handleNewComment(newComment, null)}
            />

            {comments.length === 0 ? (
              <p className="text-muted mt-4">No comments yet. Be the first to comment!</p>
            ) : (
              <div className="mt-5">
                {comments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} depth={0} />
                ))}
              </div>
            )}
          </div>
        </article>
      </section>

      <Footer />
    </>
  );
}