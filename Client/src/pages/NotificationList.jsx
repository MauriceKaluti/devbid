// src/components/notifications/NotificationList.js
import React, { useEffect, useState } from 'react';
import { adminAPI } from '../api'; // Assuming notifications in adminAPI

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await adminAPI.getNotifications(); // Adjust API
      setNotifications(res.data);
    };
    fetchNotifications();
  }, []);

  return (
    <div>
      {notifications.map(notif => (
        <p key={notif.id}>{notif.message}</p>
      ))}
    </div>
  );
};

export default NotificationList;