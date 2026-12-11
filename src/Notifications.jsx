import React, { useState } from "react";
import {
  Bell, CalendarDays, CheckCircle2, Clock,
  Trash2, ArrowLeft, CheckCheck
} from "lucide-react";
import "./Notifications.css";

function Notifications({ onBack }) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Appointment Reminder",
      message: "Your appointment with Dr. Ananya Sharma is scheduled for 12 December at 10:30 AM.",
      time: "Today, 9:00 AM",
      type: "appointment",
      read: false
    },
    {
      id: 2,
      title: "Appointment Request Received",
      message: "Your appointment request has been received and is waiting for confirmation.",
      time: "Yesterday",
      type: "clock",
      read: false
    },
    {
      id: 3,
      title: "Welcome to Voice Peer",
      message: "You can use our voice assistant to find doctors and request appointments.",
      time: "2 days ago",
      type: "success",
      read: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(items => items.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id) => {
    setNotifications(items => items.filter(n => n.id !== id));
  };

  const markRead = (id) => {
    setNotifications(items =>
      items.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const getIcon = (type) => {
    if (type === "appointment") return <CalendarDays />;
    if (type === "clock") return <Clock />;
    return <CheckCircle2 />;
  };

  return (
    <div className="patient-notifications">
      <div className="notifications-top">
        <button className="notification-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <button className="mark-all-btn" onClick={markAllRead}>
          <CheckCheck size={17} /> Mark all as read
        </button>
      </div>

      <div className="notifications-heading">
        <div className="notification-heading-icon">
          <Bell size={25} />
        </div>
        <div>
          <h2>Notifications</h2>
          <p>
            You have {unreadCount} unread notification
            {unreadCount !== 1 ? "s" : ""}.
          </p>
        </div>
      </div>

      <div className="notification-list">
        {notifications.length === 0 ? (
          <div className="notification-empty">
            <Bell size={38} />
            <h3>All caught up!</h3>
            <p>You don't have any notifications right now.</p>
          </div>
        ) : (
          notifications.map(item => (
            <div
              className={`notification-item ${item.read ? "read" : "unread"}`}
              key={item.id}
            >
              <div className={`notification-icon ${item.type}`}>
                {getIcon(item.type)}
              </div>

              <div className="notification-content">
                <div className="notification-title-row">
                  <h3>{item.title}</h3>
                  {!item.read && <span className="unread-dot" />}
                </div>
                <p>{item.message}</p>
                <span className="notification-time">{item.time}</span>
                {!item.read && (
                  <button
                    className="notification-read-btn"
                    onClick={() => markRead(item.id)}
                  >
                    Mark as read
                  </button>
                )}
              </div>

              <button
                className="notification-delete"
                onClick={() => removeNotification(item.id)}
                aria-label="Delete notification"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))
        )}
      </div>

      <p className="notification-demo-note">
        Demo notifications only. Real-time hospital alerts will be connected
        through the backend.
      </p>
    </div>
  );
}

export default Notifications;