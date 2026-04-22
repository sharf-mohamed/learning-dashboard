"use client";

import { useEffect, useState } from "react";
import { getStoredUser } from "../../../lib/userStorage";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Mohamed Ahmed",
    email: "mohamed@example.com",
  });

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  return (
    <div>
      <h1 className="section-title">My Profile</h1>

      <div className="simple-page-card">
        <h2 style={{ marginBottom: "18px" }}>{user.name}</h2>
        <p style={{ marginBottom: "10px", color: "#667085" }}>
          Frontend Developer
        </p>
        <p style={{ marginBottom: "10px" }}>
          <strong>Email:</strong> {user.email}
        </p>
        <p style={{ marginBottom: "10px" }}>
          <strong>Joined:</strong> January 2024
        </p>
        <p>
          <strong>Completed Courses:</strong> 12 Courses
        </p>
      </div>
    </div>
  );
}