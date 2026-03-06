"use client";

import { useState, useMemo } from "react";
import { accommodations, formatZAR } from "@/lib/data";
import AccommodationCard from "@/components/AccommodationCard";

export default function AccommodationsPage() {
  const [type, setType] = useState("all");
  const [maxPrice, setMaxPrice] = useState(7000);
  const [province, setProvince] = useState("all");

  const filtered = useMemo(() => {
    return accommodations.filter((a) => {
      if (type !== "all" && a.type !== type) return false;
      if (a.monthlyRent > maxPrice) return false;
      if (province !== "all" && a.province !== province) return false;
      return true;
    });
  }, [type, maxPrice, province]);

  const types = ["all", "room", "bachelor", "flat", "cottage", "house", "sharing"];
  const provinces = [
    "all",
    "Gauteng",
    "Western Cape",
    "KwaZulu-Natal",
    "Free State",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Find Your Place in Mzansi
        </h1>
        <p className="text-gray-600 text-lg">
          Affordable accommodation across South Africa. Pay deposit via CashSend
          &mdash; first come, first served!
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Property Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t === "all"
                    ? "All Types"
                    : t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Max Rent: {formatZAR(maxPrice)}/month
            </label>
            <input
              type="range"
              min={500}
              max={7000}
              step={250}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#007A4D] mt-2"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>R500</span>
              <span>R7,000</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Province
            </label>
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
            >
              {provinces.map((p) => (
                <option key={p} value={p}>
                  {p === "all" ? "All Provinces" : p}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {filtered.length} place{filtered.length !== 1 ? "s" : ""} found
        </span>
        <span className="text-xs text-[#007A4D] font-semibold bg-green-50 px-3 py-1 rounded-full">
          First come, first served!
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No places found
          </h3>
          <p className="text-gray-500">
            Try adjusting your filters to see more results.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((acc) => (
            <AccommodationCard key={acc.id} accommodation={acc} />
          ))}
        </div>
      )}
    </div>
  );
}
