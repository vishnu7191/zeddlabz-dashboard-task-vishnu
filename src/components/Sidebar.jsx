import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r h-full p-6 hidden md:block">
      <h2 className="text-indigo-600 font-bold mb-6 text-lg">Sidebar</h2>

      <nav className="space-y-3 text-sm text-slate-600">
        <div className="cursor-pointer hover:text-indigo-600">Dashboard</div>
        <div className="cursor-pointer hover:text-indigo-600">Reports</div>
        <div className="cursor-pointer hover:text-indigo-600">Analytics</div>
        <div className="cursor-pointer hover:text-indigo-600">Settings</div>
      </nav>
    </aside>
  );
}
