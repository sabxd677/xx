"use client";

import { useEffect, useState, startTransition } from "react";
import Link from "next/link";

interface ConfirmationData {
  bookingId: string;
  accommodationTitle: string;
  accommodationLocation: string;
  accommodationImage: string;
  guestName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  pricePerNight: number;
  totalPrice: number;
  depositPaid: number;
  remainingBalance: number;
}

export default function ConfirmationPage() {
  const [data, setData] = useState<ConfirmationData | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("bookingConfirmation");
    if (stored) {
      const parsed = JSON.parse(stored) as ConfirmationData;
      startTransition(() => {
        setData(parsed);
      });
    }
  }, []);

  if (!data) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          No booking found
        </h1>
        <p className="text-gray-600 mb-6">
          It looks like you haven&apos;t made a reservation yet.
        </p>
        <Link
          href="/accommodations"
          className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors"
        >
          Browse Accommodations
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Booking Confirmed!
        </h1>
        <p className="text-gray-600 text-lg">
          Your deposit has been processed. A confirmation email has been sent to{" "}
          <strong>{data.email}</strong>.
        </p>
      </div>

      {/* Booking Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-primary-600 to-accent-600 px-6 py-4 text-white flex items-center justify-between">
          <div>
            <p className="text-sm text-primary-100">Booking Reference</p>
            <p className="text-xl font-bold tracking-wider">{data.bookingId}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
            Deposit Paid
          </div>
        </div>

        <div className="p-6">
          <div className="flex gap-4 mb-6">
            <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
              <img
                src={data.accommodationImage}
                alt={data.accommodationTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {data.accommodationTitle}
              </h2>
              <p className="text-gray-500 text-sm">{data.accommodationLocation}</p>
              <p className="text-sm text-gray-600 mt-1">
                Guest: {data.guestName}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gray-50 rounded-xl p-4 mb-6">
            <div>
              <p className="text-xs text-gray-500">Check-in</p>
              <p className="font-semibold text-gray-900 text-sm">
                {new Date(data.checkIn + "T00:00:00").toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Check-out</p>
              <p className="font-semibold text-gray-900 text-sm">
                {new Date(data.checkOut + "T00:00:00").toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Nights</p>
              <p className="font-semibold text-gray-900 text-sm">
                {data.nights}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Guests</p>
              <p className="font-semibold text-gray-900 text-sm">
                {data.guests}
              </p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900">Payment Summary</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                ${data.pricePerNight} x {data.nights} night{data.nights > 1 ? "s" : ""}
              </span>
              <span className="font-medium">${data.totalPrice}</span>
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span>Deposit paid today</span>
              <span className="font-semibold">-${data.depositPaid}</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <span className="font-bold text-gray-900">
                Remaining balance (due at check-in)
              </span>
              <span className="text-xl font-bold text-gray-900">
                ${data.remainingBalance}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors text-center"
        >
          Back to Home
        </Link>
        <Link
          href="/accommodations"
          className="border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors text-center"
        >
          Browse More Stays
        </Link>
      </div>
    </div>
  );
}
