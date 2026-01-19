import { useNavigate } from 'react-router-dom';
import AdminPagesEdit from './AdminPagesEdit'; // Reuses the same form logic

export default function AdminPagesCreate() {
  const navigate = useNavigate();

  return (
    <AdminPagesEdit
      isCreate={true}
      onSaveSuccess={() => navigate('/admin/pages')}
    />
  );
}