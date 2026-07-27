"use client";

import Link from "next/link";

export default function Sidebar() {
  const menus = [
    { name: "Dashboard", href: "/admin" },
    { name: "Students", href: "/admin/students" },
    { name: "Questions", href: "/admin/questions" },
    { name: "Results", href: "/admin/results" },
    { name: "Leaderboard", href: "/admin/leaderboard" },
    { name: "Reports", href: "/admin/reports" },
    { name: "Settings", href: "/admin/settings" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">
        Exam Admin
      </h2>

      <nav className="space-y-2">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="block rounded-lg px-4 py-3 hover:bg-slate-700 transition"
          >
            {menu.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}