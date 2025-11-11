import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Content Area */}
        <main className="flex-1 grid grid-rows-[1fr_1fr] gap-4 p-4">
          {/* Top Section (Left wider than Right) */}
          <div className="grid grid-cols-[2fr_1fr] gap-4">
            <div className="bg-white rounded-lg shadow flex items-center justify-center text-gray-500">
              Top Left (2/3 width)
            </div>

            <div className="bg-white rounded-lg shadow flex items-center justify-center text-gray-500">
              Top Right (1/3 width)
            </div>
          </div>

          {/* Bottom Section (3 equal boxes) */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow flex items-center justify-center text-gray-500">
              Bottom Left
            </div>
            <div className="bg-white rounded-lg shadow flex items-center justify-center text-gray-500">
              Bottom Middle
            </div>
            <div className="bg-white rounded-lg shadow flex items-center justify-center text-gray-500">
              Bottom Right
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
