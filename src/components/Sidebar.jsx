import React from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  ClipboardList,
  MessageSquare,
  Settings,
  CreditCard,
  User,
  HelpCircle,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#f9fafc] border-r h-full hidden md:flex flex-col overflow-y-auto">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-500 text-white flex items-center justify-center rounded-full font-bold text-sm">
            G
          </div>
          <h2 className="text-indigo-600 font-semibold text-lg tracking-wide">
            GOODFOOD
          </h2>
        </div>

        {/* Menu Section */}
        <p className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wide">
          Menu
        </p>
        <nav className="space-y-1 text-sm font-medium text-gray-600 mb-8">
          <div className="flex items-center gap-3 bg-indigo-50 text-indigo-600 px-3 py-2 rounded-md cursor-pointer transition">
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </div>

          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <ShoppingCart size={16} />
            <span>Food Order</span>
          </div>

          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <ClipboardList size={16} />
            <span>Manage Menu</span>
          </div>

          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <MessageSquare size={16} />
            <span>Customer Review</span>
          </div>
        </nav>

        {/* Others Section — Now closer to Menu */}
        <p className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wide">
          Others
        </p>
        <nav className="space-y-1 text-sm font-medium text-gray-500">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <Settings size={16} />
            <span>Settings</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <CreditCard size={16} />
            <span>Payment</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <User size={16} />
            <span>Accounts</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100 transition">
            <HelpCircle size={16} />
            <span>Help</span>
          </div>
        </nav>
      </div>
    </aside>
  );
}
