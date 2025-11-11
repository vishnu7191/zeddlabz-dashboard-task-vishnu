import React, { useState } from "react";
import { mostOrderedFood } from "../data/mock";

export default function MostOrderedSection() {
  const [query, setQuery] = useState("");

  // Filter items based on search text
  const filteredItems = mostOrderedFood.items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {mostOrderedFood.title}
        </h3>
        <p className="text-sm text-gray-500">{mostOrderedFood.description}</p>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search food..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full mt-3 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Filtered Results */}
      <ul className="space-y-3 overflow-y-auto">
        {query && filteredItems.length === 0 && (
          <li className="text-center text-sm text-gray-400 py-3">
            No food found
          </li>
        )}

        {(query ? filteredItems : mostOrderedFood.items).map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-slate-50 transition"
          >
            {/* Left Side: Image + Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm border border-gray-100 flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-medium text-gray-800">{item.name}</span>
            </div>

            {/* Right Side: Price */}
            <div className="text-sm text-gray-500 font-medium tracking-wide">
              {item.price}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
