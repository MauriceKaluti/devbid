// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api';

export default function Profile() {
  const { user: authUser, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
  });

  useEffect(() => {
    if (authUser) {
      setFormData({
        name: authUser.name || '',
        email: authUser.email || '',
        phone: authUser.phone || '',
        bio: authUser.bio || '',
      });
    }
  }, [authUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess(false);

    try {
      const response = await authAPI.updateProfile(formData);
      const updatedUser = { ...authUser, ...response.data.user };
      setUser(updatedUser);
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: authUser.name || '',
      email: authUser.email || '',
      phone: authUser.phone || '',
      bio: authUser.bio || '',
    });
    setIsEditing(false);
    setError('');
  };

  return (
<section>
    <div className="container min-vh-100">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          {/* Main Card */}
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white dark:bg-gray-800">
            {/* Header */}
            <div className="bg-primary dark:bg-indigo-700 text-white text-center py-5">
              <h2 className="fw-bold mb-4 text-2xl">
                My Profile
              </h2>
            </div>

            {/* Avatar */}
            <div className="text-center" style={{ marginTop: '-70px' }}>
              <div className="d-inline-block bg-white dark:bg-gray-700 rounded-circle p-3 shadow-lg">
                <div
                  className="bg-primary dark:bg-indigo-600 text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '130px', height: '130px', fontSize: '56px', fontWeight: 'bold' }}
                >
                  {formData.name.charAt(0).toUpperCase() || 'U'}
                </div>
              </div>
            </div>

            {/* Alerts */}
            {success && (
              <div className="alert alert-success mx-4 mt-4 border-0 shadow-sm">
                Profile updated successfully!
              </div>
            )}
            {error && (
              <div className="alert alert-danger mx-4 mt-4 border-0 shadow-sm">
                {error}
              </div>
            )}

            {/* Form */}
            <div className="card-body">
              <form onSubmit={handleSave}>
                <div className="row g-4">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold text-gray-700 dark:text-gray-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-primary dark:focus:border-indigo-500"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold text-gray-700 dark:text-gray-300">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-primary dark:focus:border-indigo-500"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold text-gray-700 dark:text-gray-300">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control form-control-lg bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-primary dark:focus:border-indigo-500"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold text-gray-700 dark:text-gray-300">
                      Bio
                    </label>
                    <textarea
                      name="bio"
                      rows="5"
                      className="form-control bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-primary dark:focus:border-indigo-500 resize-none"
                      value={formData.bio}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex justify-content-between gap-3 mt-5">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="btn btn-secondary"
                        disabled={saving}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary dark:btn-indigo d-flex align-items-center gap-2"
                        disabled={saving}
                      >
                        {saving ? (
                          <>
                            <span className="spinner-border spinner-border-sm"></span> Saving...
                          </>
                        ) : (
                          <>
                            Save Changes
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="btn btn-outline-primary dark:btn-outline-indigo"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
</section>
  );
}