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

  // Full refresh - used only for top-level comments
  const fullRefresh = () => fetchData();

  // Smart update: Add new comment/reply without full reload
  const handleNewComment = (newComment, parentId = null) => {
    // Create a minimal comment object (matches what backend returns)
    const optimisticComment = {
      ...newComment,
      id: Date.now(), // temporary ID
      author: {
        id: null,
        name: newComment.guest_name || 'You',
      },
      created_at: new Date().toISOString(),
      replies: [],
    };

    if (parentId === null) {
      // Top-level comment → add to root and trigger full refresh (safer for count accuracy)
      setComments([optimisticComment, ...comments]);
      fullRefresh(); // Ensures correct order, IDs, etc.
    } else {
      // Nested reply → update tree locally
      const updateReplies = (commentsList) =>
        commentsList.map((c) => {
          if (c.id === parentId) {
            return {
              ...c,
              replies: [...(c.replies || []), optimisticComment],
            };
          }
          if (c.replies && c.replies.length > 0) {
            return {
              ...c,
              replies: updateReplies(c.replies),
            };
          }
          return c;
        });

      setComments(updateReplies(comments));
    }
  };

  // Responsive Comment Tree
  const CommentTree = ({ comment, depth = 0 }) => {
    const maxDepth = 3;
    const canReply = depth < maxDepth;

    const borderThickness = 3 - Math.min(depth, 2);
    const paddingLeft = depth * 20;

    return (
      <div
        className="mb-4"
        style={{
          borderLeft: `${borderThickness}px solid #0d6efd`,
          paddingLeft: `${paddingLeft}px`,
          marginLeft: '0',
        }}
      >
        <div className="d-flex gap-3">
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: '38px', height: '38px', fontSize: '1rem' }}
          >
            {comment.author?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>

          <div className="flex-grow-1">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2 mb-2">
              <strong className="fs-6">{comment.author?.name || 'Anonymous'}</strong>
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

            <p className="mb-3 text-break">{comment.content}</p>

            {/* Reply Form */}
            {canReply && (
              <div className="mb-3">
                <CreateBlogComment
                  postId={post.id}
                  parentId={comment.id}
                  onCommentAdded={(newComment) => handleNewComment(newComment, comment.id)}
                  buttonText="Reply"
                />
              </div>
            )}

            {/* Max depth message */}
            {!canReply && comment.replies?.length > 0 && (
              <small className="text-muted d-block mb-3">
                Further replies hidden for readability.
              </small>
            )}

            {/* Nested Replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="mt-3">
                {comment.replies.map((reply) => (
                  <CommentTree key={reply.id} comment={reply} depth={depth + 1} />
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
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section>
        <div className="container py-5 text-center">
          <h4>Post not found</h4>
          <Link to="/blog" className="btn btn-outline-primary mt-3">
            ← Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-5">
        <article className="container">
          {/* ... post content same as before ... */}
          {post.featured_image && (
            <img
              src={post.featured_image}
              className="img-fluid rounded mb-5 shadow-sm"
              alt={post.title}
              style={{ maxHeight: '500px', width: '100%', objectFit: 'cover' }}
            />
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

            {/* Top-level Comment Form */}
            <CreateBlogComment
              postId={post.id}
              onCommentAdded={(newComment) => handleNewComment(newComment, null)}
            />

            {/* Comments List */}
            {comments.length === 0 ? (
              <p className="text-muted mt-4">No comments yet. Be the first to comment!</p>
            ) : (
              <div className="mt-5">
                {comments.map((comment) => (
                  <CommentTree key={comment.id} comment={comment} depth={0} />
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