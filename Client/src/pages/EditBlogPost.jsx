import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import RichTextEditor from '../components/RichTextEditor';
import CreatableSelect from 'react-select/creatable';

export default function EditBlogPost() {
  const { id } = useParams(); // Get post ID from URL
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    featured_image: '',
    category_id: null,
    tag_ids: [],
    published: false,
    published_at: null, // Keep original published_at if exists
  });

  // Fetch categories, tags, and the specific blog post
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [catRes, tagRes, postRes] = await Promise.all([
          adminAPI.getBlogCategories(),
          adminAPI.getBlogTags(),
          adminAPI.getBlogPost(id), // Fetch single post
        ]);

        const post = postRes.data;

        setCategories(catRes.data || []);
        setTags(tagRes.data || []);

        // Pre-fill form with existing post data
        setForm({
          title: post.title || '',
          excerpt: post.excerpt || '',
          content: post.content || '',
          featured_image: post.featured_image || '',
          category_id: post.category?.id || null,
          tag_ids: post.tags?.map(tag => ({ value: tag.id, label: tag.name })) || [],
          published: post.published || false,
          published_at: post.published_at || null,
        });
      } catch (err) {
        toast.error('Failed to load post or options');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      toast.warn('Title and content are required');
      return;
    }

    setSubmitting(true);

    try {
      await adminAPI.updateBlogPost(id, {
        title: form.title.trim(),
        excerpt: form.excerpt.trim() || null,
        content: form.content,
        featured_image: form.featured_image || null,
        category_id: form.category_id,
        tag_ids: form.tag_ids.map(t => t.value),
        published: form.published,
        // Only set published_at if newly publishing (was draft → published)
        published_at: form.published && !form.published_at
          ? new Date().toISOString()
          : form.published_at,
      });

      toast.success('Blog post updated successfully!');
      navigate('/admin/blog');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update post');
    } finally {
      setSubmitting(false);
    }
  };

  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: cat.name,
  }));

  const tagOptions = tags.map(tag => ({
    value: tag.id,
    label: tag.name,
  }));

  const selectedCategory = categoryOptions.find(opt => opt.value === form.category_id) || null;
  const selectedTags = form.tag_ids; // Already in { value, label } format

  const handleCreateTag = async (inputValue) => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    try {
      const res = await adminAPI.createBlogTag({ name: trimmed });
      const newTag = res.data;
      setTags(prev => [...prev, newTag]);

      setForm(prev => ({
        ...prev,
        tag_ids: [...prev.tag_ids, { value: newTag.id, label: newTag.name }],
      }));

      toast.success(`Tag "${newTag.name}" created and added!`);
    } catch (err) {
      toast.error('Failed to create tag');
    }
  };

  if (loading) {
    return (
      <section>
        <div className="container-fluid">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Edit Post</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Edit Blog Post</h6>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-4">
              {/* Title */}
              <div className="col-12">
                <label className="form-label fw-semibold">Title *</label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="Enter an engaging title"
                  required
                  autoFocus
                />
              </div>

              {/* Category & Tags */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Category</label>
                <CreatableSelect
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={opt => setForm({ ...form, category_id: opt ? opt.value : null })}
                  placeholder="Select or create category..."
                  isClearable
                  isSearchable
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Tags</label>
                <CreatableSelect
                  isMulti
                  options={tagOptions}
                  value={selectedTags}
                  onChange={opts => setForm({ ...form, tag_ids: opts || [] })}
                  onCreateOption={handleCreateTag}
                  placeholder="Select tags or type to create new..."
                  formatCreateLabel={(input) => `Create tag: "${input}"`}
                  isSearchable
                  closeMenuOnSelect={false}
                />
                <small className="text-muted d-block mt-2">
                  Type and press Enter to create new tags instantly
                </small>
              </div>

              {/* Excerpt */}
              <div className="col-12">
                <label className="form-label fw-semibold">Excerpt (Optional)</label>
                <textarea
                  className="form-control shadow-none"
                  rows="3"
                  value={form.excerpt}
                  onChange={e => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="Short summary for previews and SEO..."
                />
              </div>

              {/* Featured Image */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Featured Image URL</label>
                <input
                  type="url"
                  className="form-control shadow-none"
                  value={form.featured_image}
                  onChange={e => setForm({ ...form, featured_image: e.target.value })}
                  placeholder="https://example.com/featured.jpg"
                />
                {form.featured_image && (
                  <div className="mt-3">
                    <img
                      src={form.featured_image}
                      alt="Featured preview"
                      className="img-fluid rounded shadow-sm"
                      style={{ maxHeight: '200px' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}
              </div>

              {/* Publish Toggle */}
              <div className="col-md-6 align-self-end">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={form.published}
                    onChange={e => setForm({ ...form, published: e.target.checked })}
                  />
                  <label className="form-check-label fw-semibold">
                    Published
                  </label>
                </div>
                {form.published && form.published_at && (
                  <small className="text-muted d-block mt-2">
                    Published on: {new Date(form.published_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </small>
                )}
              </div>

              {/* Content */}
              <div className="col-12">
                <label className="form-label fw-semibold">Content *</label>
                <RichTextEditor
                  value={form.content}
                  onChange={content => setForm({ ...form, content })}
                  placeholder="Edit your blog content..."
                />
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/blog" className="btn btn-secondary me-3">
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-success px-5"
                >
                  {submitting ? 'Saving...' : 'Update Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}