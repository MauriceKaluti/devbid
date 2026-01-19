// src/components/admin/AdminPanel.js
import React, { useEffect, useState, useContext } from 'react';
import { adminAPI, notificationAPI } from '../api'; // Assuming adminAPI has methods for users, jobs, etc.
import { useAuth } from '../context/AuthContext';

const AdminPanel = () => {
  const {user } = useAuth();
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('users');

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (activeTab === 'users') {
          const res = await adminAPI.getAllUsers();
          setUsers(res.data);
        } else if (activeTab === 'jobs') {
          const res = await adminAPI.getJobs(); // Assuming getJobs for admin
          setJobs(res.data);
        } else if (activeTab === 'notifications') {
          const res = await notificationAPI.getNotifications(); // Or admin-specific endpoint if needed
          setNotifications(res.data);
        }
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user && user.role === 'admin') { // Assuming role check
      fetchData();
    } else {
      setError('Access denied');
      setLoading(false);
    }
  }, [user, activeTab]);

  const handleBanUser = async (userId) => {
    try {
      await adminAPI.banUser(userId); // Assuming banUser method
      // Refresh users
      const res = await adminAPI.getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleModerateJob = async (jobId, action) => {
    try {
      await adminAPI.moderateJob(jobId, { action }); // e.g., approve/reject
      // Refresh jobs
      const res = await adminAPI.getJobs();
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading admin panel...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <div className="tabs mb-4">
        <button onClick={() => setActiveTab('users')} className={`mr-2 ${activeTab === 'users' ? 'font-bold' : ''}`}>Users</button>
        <button onClick={() => setActiveTab('jobs')} className={`mr-2 ${activeTab === 'jobs' ? 'font-bold' : ''}`}>Jobs</button>
        <button onClick={() => setActiveTab('notifications')} className={`mr-2 ${activeTab === 'notifications' ? 'font-bold' : ''}`}>Notifications</button>
      </div>
      {activeTab === 'users' && (
        <div>
          <h2 className="text-xl">User Management</h2>
          <ul>
            {users.map(u => (
              <li key={u.id}>
                {u.name} ({u.email}) - Role: {u.role}
                <button onClick={() => handleBanUser(u.id)} className="ml-4 text-red-500">Ban</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {activeTab === 'jobs' && (
        <div>
          <h2 className="text-xl">Job Moderation</h2>
          <ul>
            {jobs.map(job => (
              <li key={job.id}>
                {job.title} - Status: {job.status}
                <button onClick={() => handleModerateJob(job.id, 'approve')} className="ml-4 text-green-500">Approve</button>
                <button onClick={() => handleModerateJob(job.id, 'reject')} className="ml-4 text-red-500">Reject</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {activeTab === 'notifications' && (
        <div>
          <h2 className="text-xl">System Notifications</h2>
          <ul>
            {notifications.map(notif => (
              <li key={notif.id}>
                {notif.data.message} (User ID: {notif.notifiable_id})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;