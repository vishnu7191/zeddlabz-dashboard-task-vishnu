import React from "react";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <input
          type="text"
          placeholder="Search..."
          className="w-full border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Name and Avatar */}
      <div className="flex items-center gap-3 ml-6">
        <span className="font-medium text-sm">Vishnu</span>
        <div className="w-8 h-8 rounded-full bg-yellow-400 border border-gray-300"></div>
      </div>
    </header>
  );
}
