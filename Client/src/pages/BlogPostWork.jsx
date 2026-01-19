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

  const refreshComments = () => fetchData();

  // Recursive Comment Component with depth tracking
  const CommentTree = ({ comment, depth = 0 }) => {
    const maxDepth = 3; // Hide reply form at level 3 (0 = top, 1 = reply, 2 = reply to reply, 3 = too deep)

    const canReply = depth < maxDepth;

    return (
      <div className={`border-start border-3 border-primary ps-4 mb-4 ${depth > 0 ? 'mt-4' : ''}`}>
        <div className="d-flex gap-3">
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: '40px', height: '40px', fontSize: '1.1rem' }}
          >
            {comment.author?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div className="flex-grow-1">
            <div className="d-flex align-items-center gap-2 mb-1">
              <strong>{comment.author?.name || 'Anonymous'}</strong>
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
            <p className="mb-3">{comment.content}</p>

            {/* Reply Form — Only show if not too deep */}
            {canReply && (
              <CreateBlogComment
                postId={post.id}
                parentId={comment.id}
                onCommentAdded={refreshComments}
                buttonText="Reply"
              />
            )}

            {/* Optional message when max depth reached */}
            {!canReply && comment.replies && comment.replies.length > 0 && (
              <small className="text-muted d-block mb-3">
                Further replies are hidden to keep the conversation readable.
              </small>
            )}

            {/* Nested Replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="mt-4">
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
            <CreateBlogComment postId={post.id} onCommentAdded={refreshComments} />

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