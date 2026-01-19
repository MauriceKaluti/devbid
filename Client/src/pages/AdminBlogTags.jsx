import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export default function AdminBlogTags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTags = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getBlogTags();
        setTags(res.data || []);
      } catch (err) {
        toast.error('Failed to load tags');
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: 'Delete Tag?',
      html: `<p>Are you sure you want to delete <strong>"${name}"</strong>?</p>
             <p class="text-muted small">It will be removed from all associated posts.</p>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteBlogTag(id);
      setTags(tags.filter(tag => tag.id !== id));
      toast.success('Tag deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete tag');
    }
  };

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(search.toLowerCase()) ||
    tag.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Tags</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="mb-0 font-semibold">Blog Tags Management</h6>
            <Link to="/admin/blog_tag/create" className="btn btn-light btn-sm">
              <i className="fas fa-plus me-2"></i>New Tag
            </Link>
          </div>

          <div className="card-body">
            <div className="mb-4">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm"
                placeholder="Search by name or slug..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }} />
              </div>
            ) : filteredTags.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-tags fa-4x mb-3 opacity-50"></i>
                <p>{search ? 'No matching tags' : 'No tags created yet'}</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Tag Name</th>
                      <th>Slug</th>
                      <th>Used In</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTags.map((tag, index) => (
                      <tr key={tag.id}>
                        <td className="text-muted">{index + 1}</td>
                        <td>
                          <span className="badge bg-secondary text-white px-3 py-2 fs-6">
                            {tag.name}
                          </span>
                        </td>
                        <td>
                          <code className="small text-muted">{tag.slug}</code>
                        </td>
                        <td className="text-center">
                          <span className="badge bg-info">
                            {tag.posts_count || 0} post{tag.posts_count !== 1 ? 's' : ''}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="d-flex justify-content-center gap-2">
                            <Link
                              to={`/admin/blog_tags/${tag.id}/edit`}
                              className="btn btn-warning btn-sm"
                            >
                              <i className="fas fa-edit"></i>
                            </Link>
                            <button
                              onClick={() => handleDelete(tag.id, tag.name)}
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}