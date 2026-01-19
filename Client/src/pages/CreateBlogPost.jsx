import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import RichTextEditor from '../components/RichTextEditor';
import CreatableSelect from 'react-select/creatable';

export default function CreateBlogPost() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    featured_image: '',
    category_id: null,
    tag_ids: [],
    published: false,
  });

  useEffect(() => {
    Promise.all([
      adminAPI.getBlogCategories(),
      adminAPI.getBlogTags(),
    ])
      .then(([catRes, tagRes]) => {
        setCategories(catRes.data || []);
        setTags(tagRes.data || []);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load categories or tags');
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      toast.warn('Title and content are required');
      return;
    }

    try {
      await adminAPI.createBlogPost({
        title: form.title.trim(),
        excerpt: form.excerpt.trim() || null,
        content: form.content,
        featured_image: form.featured_image || null,
        category_id: form.category_id,
        tag_ids: form.tag_ids.map(t => t.value),
        published: form.published,
        published_at: form.published ? new Date().toISOString() : null,
      });

      toast.success('Blog post created successfully!');
      navigate('/admin/blog');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create post');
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
  const selectedTags = tagOptions.filter(opt => form.tag_ids.some(t => t.value === opt.value));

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

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Create Post</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Create New Blog Post</h6>
          </div>

          <div className="card-body">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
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
                      Publish immediately
                    </label>
                  </div>
                </div>

                {/* Content */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Content *</label>
                  <RichTextEditor
                    value={form.content}
                    onChange={content => setForm({ ...form, content })}
                  />
                </div>

                {/* Actions */}
                <div className="col-12 text-end">
                  <Link to="/admin/blog" className="btn btn-secondary me-3">
                    Cancel
                  </Link>
                  <button type="submit" className="btn btn-success px-5">
                    Create Post
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}