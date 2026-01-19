// src/pages/PublicMediaGallery.jsx
import { useState, useEffect } from 'react';
import { publicAPI } from '../api';
import Footer from '../components/Footer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useSkeletonTheme } from '../context/SkeletonThemeContext';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';

import Captions from 'yet-another-react-lightbox/plugins/captions'; // ← NEW
import 'yet-another-react-lightbox/plugins/captions.css'; // ← NEW CSS

import Download from 'yet-another-react-lightbox/plugins/download';

export default function PublicMediaGallery() {
  const [media, setMedia] = useState([]);
  const [filteredMedia, setFilteredMedia] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const perPage = 24;

   const { baseColor, highlightColor } = useSkeletonTheme();
  

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Prepare slides for lightbox (only images)
  const imageSlides = filteredMedia
    .filter(item => item.mime_type.startsWith('image/'))
    .map(item => ({
      src: item.url,
      alt: item.file_name,
    }));

  const fetchMedia = async (pageNum = 1, searchTerm = '') => {
    setLoading(true);
    try {
      const params = { page: pageNum, per_page: perPage };
      if (searchTerm) params.search = searchTerm;

      const res = await publicAPI.getMedia(params);
      const data = res.data;

      setMedia(data.data);
      setFilteredMedia(data.data);
      setTotal(data.total);
      setPage(data.current_page);
    } catch (err) {
      console.error('Failed to load media:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia(page, search);
  }, [page, search]);

  // Client-side filtering when typing in search
  useEffect(() => {
    if (!search.trim()) {
      setFilteredMedia(media);
      return;
    }
    const filtered = media.filter(item =>
      item.file_name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMedia(filtered);
  }, [search, media]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLightbox = (itemIndex) => {
    const imageIndex = filteredMedia
      .filter(item => item.mime_type.startsWith('image/'))
      .findIndex(img => img.id === filteredMedia[itemIndex].id);
    setLightboxIndex(imageIndex >= 0 ? imageIndex : 0);
    setLightboxOpen(true);
  };

  const renderMediaItem = (item, index) => {
    if (item.mime_type.startsWith('image/')) {
      return (
        <img
          src={item.url}
          alt={item.file_name}
          className="img-fluid rounded shadow-sm cursor-pointer transition hover:scale-105"
          style={{ height: '300px', objectFit: 'contain', width: '100%' }}
          onClick={() => openLightbox(index)}
        />
      );
    }

    if (item.mime_type.startsWith('video/')) {
      return (
        <video
          controls
          className="w-100 rounded shadow-sm"
          style={{ height: '300px', objectFit: 'cover' }}
        >
          <source src={item.url} type={item.mime_type} />
          Your browser does not support the video tag.
        </video>
      );
    }

    return (
      <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
        <i className="fas fa-file-alt fa-4x mb-3"></i>
        <p className="text-center small px-3">{item.file_name}</p>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline-primary mt-2"
        >
          View / Download
        </a>
      </div>
    );
  };

  return (
    <>
      <section className="bg-light">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold">Media Gallery</h1>
            <p className="lead text-muted">
              Explore our collection of images, videos, and documents
            </p>
          </div>

          {/* Search */}
          <div className="row justify-content-center mb-5">
            <div className="col-lg-6">
              <input
                type="search"
                placeholder="Search media by filename..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-control form-control-lg shadow-sm"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
            {loading
              ? // Skeleton Loaders
                Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="col">
                    <div className="card h-100 border-0 shadow-sm">
                      <div className="p-3 bg-white" style={{ height: '300px' }}>
                        <Skeleton height="100%" borderRadius="0.5rem" baseColor={baseColor} highlightColor={highlightColor} />
                      </div>
                      <div className="card-body py-3">
                        <Skeleton width="85%" height={20} className="mb-2" baseColor={baseColor} highlightColor={highlightColor} />
                        <Skeleton width="50%" height={16} baseColor={baseColor} highlightColor={highlightColor} />
                      </div>
                    </div>
                  </div>
                ))
              : filteredMedia.length === 0
              ? // Empty State
                <div className="col-12 text-center py-5">
                  <i className="fas fa-images fa-5x text-muted mb-4"></i>
                  <h4 className="text-muted">No media found</h4>
                  {search && (
                    <p className="text-muted">Try adjusting your search terms.</p>
                  )}
                </div>
              : // Actual Media
                filteredMedia.map((item, index) => (
                  <div key={item.id} className="col">
                    <div className="card h-100 border-0 shadow-sm overflow-hidden">
                      <div className="bg-white" style={{ height: '300px' }}>
                        {renderMediaItem(item, index)}
                      </div>
                      <div className="card-body py-3">
                        <p className="card-text text-truncate small mb-1">
                          {item.file_name}
                        </p>
                        <small className="text-muted">
                          {(item.size / 1024).toFixed(1)} KB
                        </small>
                      </div>
                    </div>
                  </div>
                ))}
          </div>

          {/* Pagination */}
          {!loading && total > perPage && (
            <nav className="mt-5 d-flex justify-content-center">
              <ul className="pagination">
                <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page - 1)}
                  >
                    Previous
                  </button>
                </li>

                {Array.from({ length: Math.ceil(total / perPage) }, (_, i) => (
                  <li
                    key={i + 1}
                    className={`page-item ${page === i + 1 ? 'active' : ''}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    page === Math.ceil(total / perPage) ? 'disabled' : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={imageSlides}
         plugins={[Captions, Zoom, Thumbnails, Fullscreen, Download]} // ← Download added
          download={{
            // Custom filename for download (uses original filename)
            filename: (slide) => slide.title || 'image',
          }}
        captions={{
          showToggle: true,
          descriptionTextAlign: 'center',
          descriptionMaxLines: 3,
        }}
        zoom={{
          maxZoomPixelRatio: 3,
          scrollToZoom: true,
        }}
        thumbnails={{
          position: 'bottom',
          width: 100,
          height: 80,
          border: 1,
          borderRadius: 4,
          padding: 8,
          gap: 16,
        }}
        carousel={{ finite: imageSlides.length <= 1 }}
      />

      <Footer />
    </>
  );
}