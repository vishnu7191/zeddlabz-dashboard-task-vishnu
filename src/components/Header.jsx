import React from "react";
import { Search, ChevronDown, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-[#f9fafc] border-b border-gray-200 px-6 py-3">
      {/* Search bar */}
      <div className="flex items-center bg-white rounded-md shadow-sm border border-gray-200 w-full max-w-md px-3 py-2">
        <Search size={16} className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search"
          className="w-full text-sm text-gray-600 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Profile + Notification */}
      <div className="flex items-center gap-6 ml-6">
        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="flex items-center justify-center w-8 h-8 bg-orange-100 rounded-full text-xl">
            🍔
          </div>
          <span className="text-sm font-medium text-gray-700">
            Delicious Burger
          </span>
          <ChevronDown size={14} className="text-gray-400" />
        </div>

        {/* Notification Icon */}
        <div className="relative cursor-pointer">
          <Bell size={18} className="text-gray-400" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
      </div>
    </header>
  );
}
