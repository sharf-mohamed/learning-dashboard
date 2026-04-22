"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getStoredUser } from "../lib/userStorage";

export default function Sidebar() {
  const pathname = usePathname();
  const [user, setUser] = useState({
    name: "Mohamed Ahmed",
    email: "mohamed@example.com",
  });

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const getLinkClass = (path: string) =>
    pathname === path ? "sidebar-link active" : "sidebar-link";

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <h1 className="logo">Sharf</h1>

        <nav className="sidebar-nav">
          <Link href="/dashboard" className={getLinkClass("/dashboard")}>
            Dashboard
          </Link>

          <Link href="/profile" className={getLinkClass("/profile")}>
            Profile
          </Link>

          <Link href="/settings" className={getLinkClass("/settings")}>
            Settings
          </Link>

          <Link href="/notifications" className={getLinkClass("/notifications")}>
            Notifications
          </Link>
        </nav>
      </div>

      <div className="sidebar-user">
        <p className="sidebar-user-name">{user.name}</p>
        <p className="sidebar-user-email">{user.email}</p>
      </div>
    </aside>
  );
}