import React from "react";
import { ratingData } from "../data/mock";

export default function RatingSection() {
  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col justify-between">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {ratingData.title}
        </h3>
        <p className="text-sm text-gray-500">{ratingData.description}</p>
      </div>

      {/* Overlapping Filled Circles */}
      <div className="relative flex justify-center items-center h-56 mt-6">
        {/* Hygiene (small top-left) */}
        <div className="absolute left-[20%] top-[15%] flex flex-col items-center">
          <div
            className="flex items-center justify-center text-white font-semibold text-lg rounded-full shadow-md"
            style={{
              width: 90,
              height: 90,
              backgroundColor: ratingData.ratings[0].color,
            }}
          >
            {ratingData.ratings[0].percent}%
          </div>
          {/* <span className="text-sm text-gray-600 mt-2">
            {ratingData.ratings[0].category}
          </span> */}
        </div>

        {/* Food Taste (largest center) */}
        <div className="absolute left-[45%] top-[25%] flex flex-col items-center z-10">
          <div
            className="flex items-center justify-center text-white font-bold text-2xl rounded-full shadow-md"
            style={{
              width: 140,
              height: 140,
              backgroundColor: ratingData.ratings[1].color,
            }}
          >
            {ratingData.ratings[1].percent}%
          </div>
          {/* <span className="text-sm text-gray-600 mt-2">
            {ratingData.ratings[1].category}
          </span> */}
        </div>

        {/* Packaging (medium bottom-left) */}
        <div className="absolute left-[10%] top-[55%] flex flex-col items-center">
          <div
            className="flex items-center justify-center text-white font-semibold text-xl rounded-full shadow-md"
            style={{
              width: 110,
              height: 110,
              backgroundColor: ratingData.ratings[2].color,
            }}
          >
            {ratingData.ratings[2].percent}%
          </div>
          {/* <span className="text-sm text-gray-600 mt-2">
            {ratingData.ratings[2].category}
          </span> */}
        </div>
      </div>
    </div>
  );
}
