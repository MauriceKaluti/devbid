// src/pages/admin/AdminSettings.jsx

import { useState, useEffect, useRef } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    site_name: '',
    site_tagline: '',
    site_description: '',
    admin_email: '',
    social_links: { facebook: '', twitter: '', instagram: '', linkedin: '' },
    site_logo: null,
    site_favicon: null,
  });

  // These will hold the full URLs from the server (like profile_picture_url)
  const [logoUrl, setLogoUrl] = useState('');
  const [faviconUrl, setFaviconUrl] = useState('');

  const [previewLogo, setPreviewLogo] = useState('');     // For new upload preview
  const [previewFavicon, setPreviewFavicon] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const logoInputRef = useRef(null);
  const faviconInputRef = useRef(null);

  useEffect(() => {
    adminAPI.getSettings().then(res => {
      const data = res.data;

      setSettings({
        ...data,
        social_links: typeof data.social_links === 'object' && data.social_links !== null
          ? data.social_links
          : { facebook: '', twitter: '', instagram: '', linkedin: '' },
      });

      // Use server-provided full URLs (just like profile_picture_url)
      setLogoUrl(data.site_logo_url || '');
      setFaviconUrl(data.site_favicon_url || '');

      // Initial preview = server URL
      setPreviewLogo(data.site_logo_url || '');
      setPreviewFavicon(data.site_favicon_url || '');

      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      setSettings({ ...settings, [field]: file });

      const reader = new FileReader();
      reader.onloadend = () => {
        if (field === 'site_logo') setPreviewLogo(reader.result);
        if (field === 'site_favicon') setPreviewFavicon(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setPreviewLogo('');
    setSettings({ ...settings, site_logo: null });
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const handleRemoveFavicon = () => {
    setPreviewFavicon('');
    setSettings({ ...settings, site_favicon: null });
    if (faviconInputRef.current) faviconInputRef.current.value = '';
  };

  const handleSocialChange = (platform, value) => {
    setSettings({
      ...settings,
      social_links: { ...settings.social_links, [platform]: value }
    });
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);

    if (!settings.site_name?.trim()) {
            toast.error('Site Name is required!');

      setSaving(false);
      return;
    }

    const formData = new FormData();
    formData.append('site_name', settings.site_name.trim());
    formData.append('site_tagline', (settings.site_tagline || '').trim());
    formData.append('site_description', (settings.site_description || '').trim());
    formData.append('admin_email', (settings.admin_email || '').trim());

    const socialLinks = settings.social_links || {};
    if (typeof socialLinks === 'object' && socialLinks !== null && !Array.isArray(socialLinks)) {
      Object.keys(socialLinks).forEach(platform => {
        formData.append(`social_links[${platform}]`, socialLinks[platform] || '');
      });
    }

    if (settings.site_logo instanceof File) {
      formData.append('site_logo', settings.site_logo);
    }
    if (settings.site_favicon instanceof File) {
      formData.append('site_favicon', settings.site_favicon);
    }

    if (!previewLogo && logoUrl) {
      formData.append('remove_logo', '1');
    }
    if (!previewFavicon && faviconUrl) {
      formData.append('remove_favicon', '1');
    }

    try {
      const response = await adminAPI.updateSettings(formData);

      // Update local previews from server response
      const updated = response.data.settings || response.data;
      setLogoUrl(updated.site_logo_url || '');
      setFaviconUrl(updated.site_favicon_url || '');
      setPreviewLogo(updated.site_logo_url || '');
      setPreviewFavicon(updated.site_favicon_url || '');

      // Show success toast
            toast.success('Settings Updated!');


      // 🔥 TRIGGER GLOBAL HEADER RELOAD 🔥
      window.dispatchEvent(new Event('settingsUpdated'));

    } catch (err) {
      console.error(err);
     toast.error(err.response?.data?.message || 'Failed to save settings');
      // alert(err.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section>
      <div className="container-fluid py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-0 fw-bold">Site Settings</h3>
              </div>

              <div className="card-body p-5">
                {success && (
                  <div className="alert alert-success shadow-sm mb-4">
                    Settings saved successfully!
                  </div>
                )}

                <form>
                  {/* Site Logo */}
                  <div className="text-center mb-5">
                    <h4 className="text-primary mb-4">Site Logo</h4>

                    <div className="d-inline-block position-relative">
                      <div className="bg-white rounded-circle p-3 shadow-lg">
                        {previewLogo ? (
                          <img
                            src={previewLogo}
                            alt="Site logo"
                            className="rounded-circle shadow-sm"
                            style={{ width: '160px', height: '160px', objectFit: 'contain' }}
                          />
                        ) : (
                          <div
                            className="bg-light border border-dashed rounded-circle d-flex align-items-center justify-content-center text-muted"
                            style={{ width: '160px', height: '160px', fontSize: '24px' }}
                          >
                            No Logo
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 shadow"
                        style={{ width: '42px', height: '42px' }}
                        title="Change logo"
                      >
                        <i className="fas fa-camera"></i>
                      </button>

                      {previewLogo && (
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 shadow"
                          style={{ width: '36px', height: '36px', fontSize: '12px' }}
                          title="Remove logo"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      )}
                    </div>

                    <input
                      type="file"
                      ref={logoInputRef}
                      onChange={(e) => handleFileChange(e, 'site_logo')}
                      accept="image/*"
                      className="d-none"
                    />
                    <p className="text-muted mt-3 small">Recommended: Transparent PNG, max 2MB</p>
                  </div>

                  {/* Favicon */}
                  <div className="text-center mb-5">
                    <h5 className="text-primary mb-3">Favicon</h5>
                    {previewFavicon ? (
                      <img src={previewFavicon} alt="Favicon" className="img-fluid rounded shadow-sm" style={{ maxHeight: '64px' }} />
                    ) : (
                      <div className="bg-light border rounded p-3 d-inline-block">No Favicon</div>
                    )}
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => faviconInputRef.current?.click()}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Change Favicon
                      </button>
                    </div>
                    <input
                      type="file"
                      ref={faviconInputRef}
                      onChange={(e) => handleFileChange(e, 'site_favicon')}
                      accept=".ico,.png,.svg"
                      className="d-none"
                    />
                  </div>

                  <hr className="my-5" />

                  {/* General Settings */}
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Site Name</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        value={settings.site_name}
                        onChange={e => setSettings({ ...settings, site_name: e.target.value })}
                        required
                      />
                      {!settings.site_name?.trim() && (
                        <div className="text-danger small mt-1">Site name is required</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Tagline</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        value={settings.site_tagline || ''}
                        onChange={e => setSettings({ ...settings, site_tagline: e.target.value })}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Site Description</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        value={settings.site_description || ''}
                        onChange={e => setSettings({ ...settings, site_description: e.target.value })}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Admin Email</label>
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        value={settings.admin_email || ''}
                        onChange={e => setSettings({ ...settings, admin_email: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Social Links */}
                  <h5 className="mt-5 mb-4 text-primary">Social Media Links</h5>
                  <div className="row g-3">
                    {['facebook', 'twitter', 'instagram', 'linkedin'].map(platform => (
                      <div className="col-md-6" key={platform}>
                        <div className="input-group">
                          <span className="input-group-text text-capitalize bg-light">{platform}</span>
                          <input
                            type="url"
                            className="form-control"
                            placeholder={`https://${platform}.com/your-page`}
                            value={settings.social_links[platform] || ''}
                            onChange={e => handleSocialChange(platform, e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-end mt-5">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving}
                      className="btn btn-primary btn-lg px-5 d-flex align-items-center gap-2"
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm"></span> Saving...
                        </>
                      ) : (
                        'Save Settings'
                      )}
                    </button>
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