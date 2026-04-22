"use client";

import { useEffect, useState } from "react";
import { getStoredUser } from "../lib/userStorage";

export default function Header() {
  const [userName, setUserName] = useState("Mohamed");

  useEffect(() => {
    const user = getStoredUser();
    setUserName(user.name);
  }, []);

  return (
    <header className="top-header">
      <div>
        <h2>👋 Welcome back, {userName}!</h2>
        <p>Here is your learning overview</p>
      </div>

      <button className="report-btn">View Report</button>
    </header>
  );
}