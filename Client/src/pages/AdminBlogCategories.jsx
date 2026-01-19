import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export default function AdminBlogCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getBlogCategories();
        setCategories(res.data || []);
      } catch (err) {
        toast.error('Failed to load categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: 'Delete Category?',
      text: `Are you sure you want to delete "${name}"? Posts in this category will become uncategorized.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteBlogCategory(id);
      setCategories(categories.filter(cat => cat.id !== id));
      toast.success('Category deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot delete category with posts');
    }
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(search.toLowerCase()) ||
    cat.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Categories</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="mb-0 font-semibold">Blog Categories</h6>
            <Link to="/admin/blog_category/create" className="btn btn-light btn-sm">
              <i className="fas fa-plus me-2"></i>New Category
            </Link>
          </div>

          <div className="card-body">
            <div className="mb-4">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" />
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-folder-open fa-4x mb-3 opacity-50"></i>
                <p>No categories found</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Slug</th>
                      <th>Description</th>
                      <th>Posts</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCategories.map((cat, index) => (
                      <tr key={cat.id}>
                        <td className="text-muted">{index + 1}</td>
                        <td>
                          <strong>{cat.name}</strong>
                        </td>
                        <td>
                          <code className="small text-muted">{cat.slug}</code>
                        </td>
                        <td className="text-muted">
                          {cat.description || <em>No description</em>}
                        </td>
                        <td className="text-center">
                          <span className="badge bg-info">
                            {cat.posts_count || 0}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="d-flex justify-content-center gap-2">
                            <Link
                              to={`/admin/blog_categories/${cat.id}/edit`}
                              className="btn btn-warning btn-sm"
                            >
                              <i className="fas fa-edit"></i>
                            </Link>
                            <button
                              onClick={() => handleDelete(cat.id, cat.name)}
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