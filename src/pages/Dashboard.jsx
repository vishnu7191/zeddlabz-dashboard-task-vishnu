import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import RevenueSection from "../components/RevenueSection";
import OrderTimeSection from "../components/OrderTimeSection";
import RatingSection from "../components/RatingSection";
import MostOrderedSection from "../components/MostOrderedSection";
import OrdersSummarySection from "../components/OrdersSummarySection";

export default function Dashboard() {
  return (
    <div className="flex w-screen h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar (fixed) */}
      <div className="fixed left-0 top-0 h-full w-64 border-r bg-white z-10">
        <Sidebar />
      </div>

      {/* Main area */}
      <div className="flex flex-col flex-1 ml-64 h-screen">
        {/* Header (fixed at top) */}
        <div className="fixed top-0 left-64 right-0 z-10">
          <Header />
        </div>

        {/* Scrollable content */}
        <main className="mt-[50px] p-6 overflow-y-auto h-[calc(100vh-64px)]">
          {/* Main Grid */}
          <div className="flex flex-col gap-6">
            {/* Top Row */}
            <div className="grid grid-cols-[2fr_1fr] gap-6">
              <RevenueSection />
              <OrderTimeSection />
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-[1fr_1fr_1fr] gap-6">
              <RatingSection />
              <MostOrderedSection />
              <OrdersSummarySection />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
