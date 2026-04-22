"use client";

import { useEffect, useState } from "react";
import { getStoredUser, saveUser } from "../../../lib/userStorage";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const user = getStoredUser();
    setName(user.name);
    setEmail(user.email);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    saveUser({ name, email });
    setMessage("Settings saved successfully!");
  }

  return (
    <div>
      <h1 className="section-title">Settings</h1>

      <div className="simple-page-card">
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="page-input"
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="page-input"
            />
          </div>

          <button className="report-btn" type="submit" style={{ width: "fit-content" }}>
            Save Changes
          </button>
        </form>

        {message && (
          <p style={{ marginTop: "18px", color: "#16a34a", fontWeight: 600 }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}