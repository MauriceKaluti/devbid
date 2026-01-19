import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link } from 'react-router-dom';

export default function AdminPages() {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    adminAPI.getPages().then(res => setPages(res.data));
  }, []);

  return (
          <section>
    <div className="container-fluid">
      <h2>Manage Pages</h2>
      <Link to="/admin/pages/create" className="btn btn-primary mb-3">Create New Page</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pages.map(page => (
            <tr key={page.id}>
              <td>{page.title}</td>
              <td>{page.slug}</td>
              <td>{page.published ? 'Published' : 'Draft'}</td>
              <td>
                <Link to={`/admin/pages/${page.id}/edit`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
     </section>
  );
}