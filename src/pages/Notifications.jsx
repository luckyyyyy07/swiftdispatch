
import { useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import NotificationCard from "../components/NotificationCard";

const initialNotifications = [
  {
    id: 1,
    title: "Shipment Booked",
    message: "Your shipment SD1001 has been successfully booked.",
    time: "Today, 10:30 AM",
    type: "booking",
    isRead: false,
  },
  {
    id: 2,
    title: "Package Picked Up",
    message: "Your package SD1002 has been picked up by the courier.",
    time: "Today, 09:15 AM",
    type: "pickup",
    isRead: false,
  },
  {
    id: 3,
    title: "Shipment In Transit",
    message: "Your shipment SD1001 is currently moving through the delivery network.",
    time: "Yesterday, 04:20 PM",
    type: "transit",
    isRead: true,
  },
  {
    id: 4,
    title: "Successfully Delivered",
    message: "Your shipment SD1003 has been delivered successfully.",
    time: "Yesterday, 11:45 AM",
    type: "delivered",
    isRead: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("swiftNotifications");
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const updateNotifications = (updated) => {
    setNotifications(updated);
    localStorage.setItem("swiftNotifications", JSON.stringify(updated));
  };

  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, isRead: true } : item
    );

    updateNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      isRead: true,
    }));

    updateNotifications(updated);
  };

  const clearNotifications = () => {
    updateNotifications([]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Notifications
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Stay updated with your shipment activities.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <CheckCheck size={17} />
            Mark all read
          </button>

          <button
            onClick={clearNotifications}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-100 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Bell size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Notifications</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {notifications.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Bell size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Unread Notifications</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {unreadCount}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              {...notification}
              onMarkRead={() => markAsRead(notification.id)}
            />
          ))
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <Bell size={36} className="mx-auto text-slate-300" />
            <h3 className="font-semibold text-slate-700 mt-3">
              No notifications
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              You're all caught up!
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Notifications;