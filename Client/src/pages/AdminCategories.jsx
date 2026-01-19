// src/components/admin/AdminCategories.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // SweetAlert2 for beautiful confirmation dialogs
import { categoryAPI } from '../api'; // Adjust path if needed

const AdminCategories = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');

  // Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryAPI.getAdminCategories();
        const data = res.data?.data || res.data || [];
        if (!Array.isArray(data)) {
          throw new Error('Invalid categories response format');
        }
        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories:', err);
        setError('Could not load categories. Please try again later.');
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleEdit = (id) => {
    navigate(`/admin/categories/${id}/edit`);
  };

  const handleDelete = async (id, name) => {
    // SweetAlert2 confirmation dialog
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${name}". This action cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
      reverseButtons: true,
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await categoryAPI.deleteCategory(id);
      setCategories(prev => prev.filter(cat => cat.id !== id));

      // Success toast/alert
      Swal.fire({
        title: 'Deleted!',
        text: 'Category has been deleted successfully.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to delete category. Please try again.',
        icon: 'error',
      });
      console.error(err);
    }
  };

  // Row click → go to edit
  const handleRowClick = (cat) => {
    navigate(`/admin/categories/${cat.id}/edit`);
  };

  // Toggle sort direction
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1); // Reset to first page when sorting changes
  };

  // Processed data: search → sort → paginate
  const processedCategories = useMemo(() => {
    let result = [...categories];

    // 1. Search filter
    if (searchText.trim()) {
      const lower = searchText.toLowerCase();
      result = result.filter(cat =>
        cat.name?.toLowerCase().includes(lower) ||
        cat.slug?.toLowerCase().includes(lower)
      );
    }

    // 2. Sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key] ?? '';
        const bValue = b[sortConfig.key] ?? '';
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    const totalItems = result.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    // 3. Pagination
    const start = (currentPage - 1) * itemsPerPage;
    const paginated = result.slice(start, start + itemsPerPage);

    return { paginated, totalItems, totalPages };
  }, [categories, searchText, sortConfig, currentPage]);

  const { paginated, totalItems, totalPages } = processedCategories;

  // Go to specific page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
      <section>
        <div className="container-fluid">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-4 fs-5">Loading categories...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-danger text-center py-5 mx-3">{error}</div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container-fluid mb-5">
        <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
          <h2 className="mb-0 fw-bold">Manage Categories</h2>
          <button
            className="btn btn-success btn-lg px-4"
            onClick={() => navigate('/admin/categories/create')}
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add New Category
          </button>
        </div>

        {/* Search */}
        <div className="mb-5">
          <input
            type="search"
            className="form-control form-control-lg shadow-sm"
            placeholder="Search by name or slug..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1); // Reset pagination on search
            }}
          />
        </div>

        {paginated.length === 0 ? (
          <div className="alert alert-info text-center py-5 shadow-sm">
            <h4 className="mb-3">No categories found</h4>
            <p className="mb-4 text-muted fs-5">
              {searchText.trim()
                ? 'No results match your search. Try different keywords.'
                : "You haven't created any categories yet."}
            </p>
            <button
              className="btn btn-primary btn-lg px-5"
              onClick={() => navigate('/admin/categories/create')}
            >
              Add New Category
            </button>
          </div>
        ) : (
          <div className="card shadow border-0 rounded-4 overflow-hidden">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover table-striped mb-0 align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th
                        scope="col"
                        className="ps-4 cursor-pointer user-select-none"
                        onClick={() => requestSort('name')}
                      >
                        Name{' '}
                        {sortConfig.key === 'name' &&
                          (sortConfig.direction === 'asc' ? '↑' : '↓')}
                      </th>
                      <th
                        scope="col"
                        className="cursor-pointer user-select-none"
                        onClick={() => requestSort('slug')}
                      >
                        Slug{' '}
                        {sortConfig.key === 'slug' &&
                          (sortConfig.direction === 'asc' ? '↑' : '↓')}
                      </th>
                      <th scope="col" className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((cat) => (
                      <tr
                        key={cat.id}
                        onClick={() => handleRowClick(cat)}
                        style={{ cursor: 'pointer' }}
                        className="hover-bg-light"
                      >
                        <td className="ps-4 mobile-font fw-bold">{cat.name}</td>
                        <td>
                          <code className="bg-light px-2 mobile-font py-1 rounded">{cat.slug}</code>
                        </td>
                        <td className="text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-warning mobile-font"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(cat.id);
                              }}
                              title="Edit Category"
                            >
                              <i className="fas fa-edit"></i> Edit
                            </button>
                            <button
                              className="btn btn-outline-danger mobile-font"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(cat.id, cat.name);
                              }}
                              title="Delete Category"
                            >
                              <i className="fas fa-trash"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="card-footer bg-light d-flex justify-content-between align-items-center py-3 px-4 flex-wrap gap-3">
                <div className="text-muted">
                  Showing {paginated.length} of {totalItems} categories • Page {currentPage} of {totalPages}
                </div>

                <nav aria-label="Pagination">
                  <ul className="pagination mb-0">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(page =>
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 2 && page <= currentPage + 2)
                      )
                      .map(page => (
                        <li
                          key={page}
                          className={`page-item ${page === currentPage ? 'active' : ''}`}
                        >
                          <button
                            className="page-link"
                            onClick={() => goToPage(page)}
                          >
                            {page}
                          </button>
                        </li>
                      ))}

                    <li className={`page-item ${currentPage >= totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage >= totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminCategories;