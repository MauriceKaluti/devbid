// src/components/LayoutRenderer.jsx

import React from 'react';

/**
 * LayoutRenderer
 * Renders dynamic page blocks from JSON layout_blocks
 * Safe, extensible, and Bootstrap-styled
 */
export default function LayoutRenderer({ blocks }) {
  // Safety check
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return (
      <div className="text-center py-10 text-muted">
        <i className="fas fa-info-circle fa-3x mb-4 text-primary"></i>
        <p className="lead">No content blocks to display</p>
      </div>
    );
  }

  return (
    <div className="layout-renderer">
      {blocks.map((block, index) => {
        // Use index as key fallback, but prefer block.id if available
        const key = block.id || index;

        switch (block.type) {
          case 'hero':
            return <HeroBlock key={key} data={block.data} />;
          case 'text':
            return <TextBlock key={key} data={block.data} />;
          case 'image':
            return <ImageBlock key={key} data={block.data} />;
          case 'gallery':
            return <GalleryBlock key={key} data={block.data} />;
          case 'columns':
            return <ColumnsBlock key={key} data={block.data} />;
          default:
            return (
              <UnknownBlock key={key} type={block.type} />
            );
        }
      })}
    </div>
  );
}

// ==================== BLOCK COMPONENTS ====================

const HeroBlock = ({ data = {} }) => (
  <section className="py-5 bg-primary text-white text-center position-relative overflow-hidden">
    <div className="container py-5">
      {data.title && <h1 className="display-4 fw-bold mb-4">{data.title}</h1>}
      {data.subtitle && <p className="lead mb-5">{data.subtitle}</p>}
      {data.buttonText && data.buttonUrl && (
        <a href={data.buttonUrl} className="btn btn-light btn-lg px-5">
          {data.buttonText}
        </a>
      )}
    </div>
    <div className="position-absolute bottom-0 start-0 end-0 opacity-25">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-100">
        <path fill="currentColor" d="M0,0V60C240,120 480,0 720,0C960,0 1200,120 1440,60V0H0Z"></path>
      </svg>
    </div>
  </section>
);

const TextBlock = ({ data = {} }) => {
  if (!data.content) return null;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div
            className="text-content lead"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </div>
      </div>
    </div>
  );
};

const ImageBlock = ({ data = {} }) => {
  if (!data.url) return null;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <figure className="figure text-center">
            <img
              src={data.url}
              alt={data.alt || data.caption || 'Page image'}
              className="img-fluid rounded shadow-lg"
              style={{ maxHeight: '600px', objectFit: 'contain' }}
            />
            {data.caption && (
              <figcaption className="figure-caption mt-3 text-muted">
                {data.caption}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </div>
  );
};

const GalleryBlock = ({ data = {} }) => {
  const images = data.images || [];

  if (images.length === 0) return null;

  return (
    <div className="container py-5">
      <div className="row g-4">
        {images.map((img, i) => (
          <div key={i} className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm overflow-hidden">
              <img
                src={img.url}
                alt={img.alt || `Gallery image ${i + 1}`}
                className="card-img-top"
                style={{ height: '250px', objectFit: 'cover' }}
              />
              {img.caption && (
                <div className="card-body py-3">
                  <p className="card-text small text-muted text-center">{img.caption}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ColumnsBlock = ({ data = {} }) => {
  const columns = data.columns || [];

  if (columns.length === 0) return null;

  const gridClass = columns.length === 2 ? 'col-md-6' : 'col-lg-4 col-md-6';

  return (
    <div className="container py-5">
      <div className="row g-5">
        {columns.map((col, i) => (
          <div key={i} className={gridClass}>
            {col.title && <h3 className="h4 fw-bold mb-3">{col.title}</h3>}
            {col.content && (
              <div dangerouslySetInnerHTML={{ __html: col.content }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const UnknownBlock = ({ type }) => (
  <div className="container py-5">
    <div className="alert alert-warning text-center">
      <i className="fas fa-exclamation-triangle me-2"></i>
      <strong>Unknown block type:</strong> <code>{type}</code>
      <br />
      <small className="text-muted">This block is not yet supported in the renderer.</small>
    </div>
  </div>
);