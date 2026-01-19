// src/pages/Profile.jsx
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api';
import { toast } from 'react-toastify';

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
    password: '',
    password_confirmation: '',
  });

  const [previewUrl, setPreviewUrl] = useState('');
  const [profilePicture, setProfilePicture] = useState(null); // selected file
  const fileInputRef = useRef(null);

  // Load initial data
  useEffect(() => {
    if (authUser) {
      setFormData({
        name: authUser.name || '',
        email: authUser.email || '',
        phone: authUser.phone || '',
        bio: authUser.bio || '',
        password: '',
        password_confirmation: '',
      });
      setPreviewUrl(authUser.profile_picture_url || '');
    }
  }, [authUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemovePicture = () => {
    setPreviewUrl('');
    setProfilePicture(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

 const handleSave = async (e) => {
  e.preventDefault();
  setSaving(true);
  setError('');
  setSuccess(false);

  try {
    // === BUILD FormData properly ===
    const data = new FormData();

    data.append('name', formData.name.trim());
    data.append('email', formData.email.trim());
    data.append('phone', formData.phone || '');
    data.append('bio', formData.bio || '');

    // Only send password if user typed something
    if (formData.password) {
      data.append('password', formData.password);
      data.append('password_confirmation', formData.password_confirmation);
    }

    // Append new profile picture if selected
    if (profilePicture) {
      data.append('profile_picture', profilePicture);
    }

    // Append remove flag if user removed the picture
    if (authUser.profile_picture_url && !previewUrl) {
      data.append('remove_picture', '1');
    }

    // === Send request ===
    const response = await authAPI.updateProfile(data);

    // === Success handling ===
    const serverUser = response.data?.user;

    if (!serverUser) {
      throw new Error('Invalid response from server');
    }

    const updatedUser = {
      ...authUser,
      ...serverUser,
      profile_picture_url: serverUser.profile_picture_url || null,
    };

    setUser(updatedUser);

    // Sync form with fresh server data
    setFormData((prev) => ({
      ...prev,
      name: serverUser.name || '',
      email: serverUser.email || '',
      phone: serverUser.phone || '',
      bio: serverUser.bio || '',
      password: '',
      password_confirmation: '',
    }));

    setPreviewUrl(updatedUser.profile_picture_url || '');
    setProfilePicture(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }


    setSuccess(true);
    setIsEditing(false);

   toast.success('Profile updated successfully!');
    
   
  } catch (err) {
    let errorMessage = 'Failed to update profile';

    if (err.response?.data) {
      const serverMessage = err.response.data.message;
      const validationErrors = err.response.data.errors;

      errorMessage = serverMessage || errorMessage;

      if (validationErrors) {
        const details = Object.values(validationErrors).flat().join(' ');
        errorMessage += `. ${details}`;
      }
    } else if (err.message) {
      errorMessage += `: ${err.message}`;
    }

    setError(errorMessage);

   toast.error(errorMessage);


  } finally {
    setSaving(false);
  }
};

  const handleCancel = () => {
    if (authUser) {
      setFormData({
        name: authUser.name || '',
        email: authUser.email || '',
        phone: authUser.phone || '',
        bio: authUser.bio || '',
        password: '',
        password_confirmation: '',
      });
      setPreviewUrl(authUser.profile_picture_url || '');
      setProfilePicture(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
    setIsEditing(false);
    setError('');
  };

  return (
    <section>
      <div className="container min-vh-100">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white dark:bg-gray-800">
              <div className="bg-primary dark:bg-indigo-700 text-white text-center py-5">
                <h2 className="fw-bold mb-4 text-2xl">My Profile</h2>
              </div>

              {/* Avatar */}
              <div className="text-center" style={{ marginTop: '-70px' }}>
                <div className="d-inline-block bg-white dark:bg-gray-700 rounded-circle p-3 shadow-sm position-relative">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Profile"
                      className="rounded-circle shadow-sm"
                      style={{ width: '130px', height: '130px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      className="bg-primary dark:bg-indigo-600 text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                      style={{ width: '130px', height: '130px', fontSize: '56px', fontWeight: 'bold' }}
                    >
                      {formData.name.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}

                  {/* Change Picture Button */}
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 shadow"
                      style={{ width: '38px', height: '38px' }}
                      title="Change picture"
                    >
                      <i className="fas fa-camera"></i>
                    </button>
                  )}

                  {/* Remove Picture Button */}
                  {isEditing && previewUrl && (
                    <button
                      type="button"
                      onClick={handleRemovePicture}
                      className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 shadow"
                      style={{ width: '34px', height: '34px', fontSize: '12px' }}
                      title="Remove picture"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  )}
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="d-none"
                />
              </div>

              {/* Alerts */}
      {success && (
  <div className="alert alert-success mx-4 mt-4 border-0 shadow-sm alert-dismissible fade show" role="alert">
    Profile updated successfully!
    <button
      type="button"
      className="btn-close"
      onClick={() => setSuccess(false)}
      aria-label="Close"
    ></button>
  </div>
)}

{error && (
  <div className="alert alert-danger mx-4 mt-4 border-0 shadow-sm alert-dismissible fade show" role="alert">
    {error}
    <button
      type="button"
      className="btn-close"
      onClick={() => setError('')}
      aria-label="Close"
    ></button>
  </div>
)}

              {/* Form */}
              <div className="card-body p-4">
                <form onSubmit={handleSave}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-lg"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-lg"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control form-control-lg"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Bio</label>
                      <textarea
                        name="bio"
                        rows="5"
                        className="form-control"
                        value={formData.bio}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    {isEditing && (
                      <>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            New Password (leave blank to keep current)
                          </label>
                          <input
                            type="password"
                            name="password"
                            className="form-control form-control-lg"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            autoComplete="new-password"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">Confirm Password</label>
                          <input
                            type="password"
                            name="password_confirmation"
                            className="form-control form-control-lg"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            placeholder="••••••••"
                            autoComplete="new-password"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="d-flex justify-content-between gap-3 mt-5">
                    {isEditing ? (
                      <>
                        <button type="button" onClick={handleCancel} className="btn btn-secondary" disabled={saving}>
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn btn-primary d-flex align-items-center gap-2"
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <span className="spinner-border spinner-border-sm"></span> Saving...
                            </>
                          ) : (
                            'Save Changes'
                          )}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="btn btn-outline-primary"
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