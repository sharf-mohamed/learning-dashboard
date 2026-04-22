"use client";

import { useEffect, useMemo, useState } from "react";
import NotificationItem from "../../../components/NotificationItem";

type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchNotifications() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=6"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch notifications");
      }

      const data = await response.json();

      const formattedData = data.map(
        (item: { id: number; title: string; body: string }) => ({
          id: item.id,
          title: item.title,
          description: item.body,
          time: `${item.id} hours ago`,
        })
      );

      setNotifications(formattedData);
    } catch (err) {
      setError("Something went wrong while loading notifications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNotifications();
  }, []);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [notifications, searchTerm]);

  return (
    <div>
      <h1 className="section-title">Notifications</h1>

    <div className="page-toolbar">
  <input
    type="text"
    placeholder="Search notifications..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="page-input"
  />

  <button
    onClick={fetchNotifications}
    className="report-btn"
    type="button"
  >
    Refresh
  </button>
</div>

      {loading && <p>Loading notifications...</p>}

      {error && (
        <p style={{ color: "red", marginBottom: "12px" }}>
          {error}
        </p>
      )}

      {!loading && !error && filteredNotifications.length === 0 && (
        <p>No notifications found.</p>
      )}

      {!loading && !error && filteredNotifications.length > 0 && (
        <div className="notifications-wrapper">
          {filteredNotifications.map((item) => (
            <NotificationItem
              key={item.id}
              title={item.title}
              description={item.description}
              time={item.time}
            />
          ))}
        </div>
      )}
    </div>
  );
}