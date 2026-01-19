// src/components/dashboard/Reports.js
import React, { useEffect, useState } from 'react';
import { dashboardAPI, notificationAPI } from '../api';

const Reports = () => {
  const [data, setData] = useState({});
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const dashboardRes = await dashboardAPI.getDashboard();
      setData(dashboardRes.data);
      
      const notifRes = await notificationAPI.getNotifications({ unread: true });
      setNotifications(notifRes.data);
    };
    fetchData();
  }, []);

  const handleMarkRead = async (id) => {
    await notificationAPI.markAsRead(id);
    // Refresh notifications
    const res = await notificationAPI.getNotifications({ unread: true });
    setNotifications(res.data);
  };

  return (
    <div>
      <p>Jobs Posted: {data.jobs_posted}</p>
      <p>Bids Made: {data.bids_made}</p>
      <div className="mt-4">
        <h2>Unread Notifications</h2>
        {notifications.length === 0 ? (
          <p>No unread notifications.</p>
        ) : (
          <ul>
            {notifications.map(notif => (
              <li key={notif.id}>
                {notif.data.message}
                <button onClick={() => handleMarkRead(notif.id)} className="ml-2 text-blue-500">Mark Read</button>
              </li>
            ))}
          </ul>
        )}
        <button onClick={async () => {
          await notificationAPI.markAllAsRead();
          setNotifications([]);
        }}>Mark All Read</button>
      </div>
    </div>
  );
};

export default Reports;