import { useEffect, useState } from 'react';
import { publicAPI } from '../api';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Footer from '../components/Footer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useSkeletonTheme } from '../context/SkeletonThemeContext';

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingFilters, setLoadingFilters] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategorySlug = searchParams.get('category');

   const { baseColor, highlightColor } = useSkeletonTheme();
 

  // 1. Load categories ONLY ONCE (on component mount)
  useEffect(() => {
    const fetchFilters = async () => {
      try {
        setLoadingFilters(true);

        const categoriesRes = await publicAPI.getPublicBlogCategories();

        setCategories(categoriesRes.data || []);
      } catch (err) {
        toast.error('Failed to load categories');
        console.error(err);
      } finally {
        setLoadingFilters(false);
      }
    };

    fetchFilters();
    // No dependencies → runs only once
  }, []);

  // 2. Load posts whenever category filter changes
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoadingPosts(true);

        const postsRes = await publicAPI.getPublicBlogPosts({
          category: selectedCategorySlug || undefined,
        });

        setPosts(postsRes.data.data || []);
      } catch (err) {
        toast.error('Failed to load posts');
        console.error(err);
        setPosts([]);
      } finally {
        setLoadingPosts(false);
      }
    };

    fetchPosts();
  }, [selectedCategorySlug]);

  const handleCategoryClick = (slug) => {
    const newParams = new URLSearchParams(searchParams);
    if (selectedCategorySlug === slug) {
      newParams.delete('category');
    } else {
      newParams.set('category', slug);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const hasActiveFilter = !!selectedCategorySlug;

  return (
    <>
      <section>
        <div className="container py-5">
          {/* Active Filter Indicator */}
          {hasActiveFilter && (
            <div className="text-center mb-3">
              <span className="text-muted small">
                Filtering by: <strong>{selectedCategorySlug}</strong>
                {' '}
                <button onClick={clearFilters} className="btn btn-sm btn-outline-secondary ms-2">
                  Clear filter
                </button>
              </span>
            </div>
          )}

          {/* Category Pills – show skeleton only during initial load */}
          <div className="text-center mb-5">
            <div className="d-inline-flex flex-wrap gap-2 justify-content-center">
              {loadingFilters ? (
                Array(6).fill(0).map((_, i) => (
                  <Skeleton
                    key={i}
                    width={110}
                    height={32}
                    borderRadius={999}
                    className="me-2 mb-2"
                        baseColor={baseColor}
                    highlightColor={highlightColor}
                  />
                ))
              ) : (
                <>
                  <button
                    onClick={() => handleCategoryClick('')}
                    className={`badge px-4 py-2 fs-6 ${!selectedCategorySlug ? 'bg-dark text-white' : 'bg-light text-dark border'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.slug)}
                      className={`badge px-4 py-2 fs-6 ${selectedCategorySlug === cat.slug ? 'bg-dark text-white' : 'bg-light text-dark border'}`}
                    >
                      {cat.name} ({cat.posts_count || 0})
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Posts / Skeleton */}
          {loadingPosts ? (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="col">
                  <div className="card h-100 shadow-sm border-0">
                    <Skeleton 
                      height={200} 
                      className="card-img-top"
                      baseColor={baseColor}
                      highlightColor={highlightColor} 
                    />
                    <div className="card-body d-flex flex-column">
                      <Skeleton 
                        height={28} 
                        width="85%" 
                        className="mb-3" 
                        baseColor={baseColor}
                      highlightColor={highlightColor}
                      />
                      <Skeleton 
                        count={3} 
                        className="mb-2" 
                        baseColor={baseColor}
                      highlightColor={highlightColor}
                      />
                      <div className="mt-auto">
                        <Skeleton 
                          width={120} 
                          height={20} 
                          className="mb-2" 
                          baseColor={baseColor}
                      highlightColor={highlightColor}
                        />
                        <Skeleton 
                          width={80} 
                          height={24} 
                          baseColor={baseColor}
                      highlightColor={highlightColor}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-5">
              <i className="fas fa-newspaper fa-5x text-muted opacity-50 mb-4"></i>
              <h3 className="text-muted">
                {hasActiveFilter ? 'No posts match your filter' : 'No blog posts yet'}
              </h3>
              <p className="text-muted">
                {hasActiveFilter ? 'Try adjusting your filter.' : 'Check back soon for updates!'}
              </p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {posts.map(post => (
                <div key={post.id} className="col">
                  <article className="card h-100 shadow-sm border-0 hover-shadow transition">
                    {post.featured_image && (
                      <img
                        src={post.featured_image}
                        className="card-img-top"
                        alt={post.title}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                    )}
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title fw-bold">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="text-decoration-none text-primary stretched-link"
                        >
                          {post.title}
                        </Link>
                      </h5>

                      {post.excerpt && (
                        <p className="card-text text-muted flex-grow-1">
                          {post.excerpt}
                        </p>
                      )}

                      <div className="mt-auto">
                        <small className="text-muted d-block mb-2">
                          {formatDate(post.published_at)}
                        </small>

                        {post.category && (
                          <span className="badge bg-dark text-white me-2">
                            {post.category.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}