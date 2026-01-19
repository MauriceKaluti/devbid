import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export default function AdminBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getBlogPosts({ page: currentPage });

        // Laravel paginated response
        const { data, current_page, last_page, total } = res.data;

        setPosts(data || []);
        setCurrentPage(current_page);
        setTotalPages(last_page);
        setTotalPosts(total);
      } catch (err) {
        toast.error('Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [currentPage]); // Re-fetch when page changes

  const handleDelete = async (id, title) => {
    const result = await Swal.fire({
      title: 'Delete Post?',
      html: `<p>Are you sure you want to delete <strong>"${title}"</strong>?</p>
             <p class="text-muted small">This action cannot be undone.</p>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteBlogPost(id);
      setPosts(posts.filter(post => post.id !== id));
      toast.success('Blog post deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete post');
    }
  };

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.excerpt?.toLowerCase().includes(search.toLowerCase()) ||
    post.category?.name.toLowerCase().includes(search.toLowerCase()) ||
    post.tags?.some(tag => tag.name.toLowerCase().includes(search.toLowerCase()))
  );

const formatDate = (dateString) => {
  if (!dateString) return '—';

  const date = new Date(dateString);

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true, // Uses 12-hour clock with AM/PM (set to false for 24-hour)
  });
};

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Blog Posts</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="mb-0 font-semibold">
              Manage Blog Posts ({totalPosts} total)
            </h6>
            <Link to="/admin/blog/create" className="btn btn-light btn-sm">
              <i className="fas fa-plus me-2"></i>New Post
            </Link>
          </div>

          <div className="card-body">
            <div className="mb-4">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm"
                placeholder="Search by title, excerpt, category, or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-newspaper fa-4x mb-3 opacity-50"></i>
                <p>{search ? 'No posts match your search' : 'No blog posts yet. Create your first one!'}</p>
              </div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Tags</th>
                        <th>Status</th>
                        <th>Published</th>
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPosts.map((post, index) => (
                        <tr key={post.id}>
                          <td className="text-muted">{(currentPage - 1) * 20 + index + 1}</td>
                          <td>
                            <div>
                              <strong>{post.title}</strong>
                              {post.excerpt && (
                                <p className="text-muted small mb-0 mt-1">
                                  {post.excerpt.length > 80
                                    ? post.excerpt.substring(0, 80) + '...'
                                    : post.excerpt}
                                </p>
                              )}
                            </div>
                          </td>
                          <td>
                            {post.category ? (
                              <span className="badge bg-info">{post.category.name}</span>
                            ) : (
                              <em className="text-muted">Uncategorized</em>
                            )}
                          </td>
                          <td>
                            {post.tags && post.tags.length > 0 ? (
                              <div className="d-flex flex-wrap gap-1">
                                {post.tags.map(tag => (
                                  <span key={tag.id} className="badge bg-secondary small">
                                    {tag.name}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <em className="text-muted">No tags</em>
                            )}
                          </td>
                          <td>
                            <span className={`badge ${post.published ? 'bg-success' : 'bg-warning text-dark'}`}>
                              {post.published ? 'Published' : 'Draft'}
                            </span>
                          </td>
                          <td>{formatDate(post.published_at) || '—'}</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-center gap-2">
                              <Link
                                to={`/admin/blog/${post.id}/edit`}
                                className="btn btn-warning btn-sm"
                              >
                                <i className="fas fa-edit me-1"></i>Edit
                              </Link>
                              <button
                                onClick={() => handleDelete(post.id, post.title)}
                                className="btn btn-danger btn-sm"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <nav aria-label="Page navigation" className="mt-4">
                    <ul className="pagination justify-content-center">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          Previous
                        </button>
                      </li>

                      {/* Show page numbers */}
                      {[...Array(totalPages)].map((_, i) => (
                        <li
                          key={i + 1}
                          className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                        >
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}

                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}