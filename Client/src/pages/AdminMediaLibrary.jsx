import { useState, useEffect } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2'; // <-- Add this import (install via: npm install sweetalert2)

export default function AdminMediaLibrary({ onSelect, selectable = false }) {
  const [media, setMedia] = useState([]);
  const [filteredMedia, setFilteredMedia] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const perPage = 12;

  const fetchMedia = (pageNum = 1, searchTerm = '') => {
    adminAPI
      .getAllMedia({ page: pageNum, search: searchTerm })
      .then((res) => {
        const data = res.data;
        setMedia(data.data);
        setFilteredMedia(data.data);
        setTotal(data.total);
        setPage(data.current_page);
      })
      .catch((err) => console.error('Fetch media error:', err));
  };

  useEffect(() => {
    fetchMedia(page, search);
  }, []);

  useEffect(() => {
    const filtered = media.filter((item) =>
      item.file_name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMedia(filtered);
  }, [search, media]);

  const handlePageChange = (newPage) => {
    fetchMedia(newPage, search);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    setUploading(true);
    const uploadPromises = files.map(async (file) => {
      const formData = new FormData();
      formData.append('file', file);
      try {
        await adminAPI.uploadMedia(formData);
      } catch (err) {
        console.error('Upload failed:', file.name, err);
      }
    });

    await Promise.all(uploadPromises);
    fetchMedia(page, search);
    setUploading(false);
  };

  // Updated delete handler with SweetAlert2 confirmation
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the file. This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await adminAPI.deleteMedia(id);
      toast.success('File deleted successfully');
      fetchMedia(page, search);
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Failed to delete the file');
    }
  };

  return (
    <section>
      <div className="container-fluid">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0 fw-bold">Media Library ({total} files)</h4>
          <div className="d-flex gap-1">
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control shadow-none"
              style={{ maxWidth: '250px' }}
            />
            <label
              className={`btn btn-primary ${uploading ? 'disabled' : ''} ${
                dragOver ? 'btn-success' : ''
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {uploading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Uploading...
                </>
              ) : dragOver ? (
                'Drop files here'
              ) : (
                'Upload'
              )}
              <input
                type="file"
                multiple
                className="d-none"
                onChange={(e) => handleFiles(Array.from(e.target.files))}
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        {/* Drag & Drop Zone */}
        <div
          className={`border-2 border border-dashed rounded-lg p-5 text-center mb-4 transition ${
            dragOver ? 'border-success bg-success-subtle' : 'border-gray-300'
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <i className="fas fa-cloud-upload-alt fa-3x text-muted mb-3"></i>
          <p className="mb-0">Drag & drop files here, or click "Upload Files"</p>
        </div>

        {/* Media Grid */}
        {filteredMedia.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="fas fa-images fa-4x mb-3"></i>
            <p>No media found</p>
          </div>
        ) : (
          <>
            <div className="row g-4">
              {filteredMedia.map((item) => (
                <div key={item.id} className="col-md-4 col-lg-3">
                  <div className="card h-100 shadow-sm">
                    {item.mime_type.startsWith('image/') ? (
                      <>
                        <img
                          src={item.url}
                          alt={item.file_name}
                          className="card-img-top"
                          style={{ height: '200px', objectFit: 'contain' }}
                        />
                        <div className="card-body d-flex flex-column">
                          <h6 className="card-title text-truncate">{item.file_name}</h6>
                          <small className="text-muted">
                            {(item.size / 1024).toFixed(1)} KB
                          </small>
                          <div className="mt-auto d-flex gap-2">
                            {selectable && (
                              <button
                                className="btn btn-outline-primary btn-sm flex-grow-1"
                                onClick={() => onSelect(item)}
                              >
                                Select
                              </button>
                            )}
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDelete(item.id)}
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="card-body text-center py-5">
                        <i className="fas fa-file-alt fa-4x text-muted mb-3"></i>
                        <p className="small">{item.file_name}</p>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {total > perPage && (
              <nav className="mt-5">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => handlePageChange(page - 1)}>
                      Previous
                    </button>
                  </li>
                  {[...Array(Math.ceil(total / perPage))].map((_, i) => (
                    <li
                      key={i}
                      className={`page-item ${page === i + 1 ? 'active' : ''}`}
                    >
                      <button className="page-link" onClick={() => handlePageChange(i + 1)}>
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li
                    className={`page-item ${
                      page === Math.ceil(total / perPage) ? 'disabled' : ''
                    }`}
                  >
                    <button className="page-link" onClick={() => handlePageChange(page + 1)}>
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}