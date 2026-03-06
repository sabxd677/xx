"use client";

import { useEffect, useState, startTransition } from "react";
import Link from "next/link";
import { WHATSAPP_NUMBER, formatZAR } from "@/lib/data";

interface ConfirmationData {
  bookingId: string;
  accommodationTitle: string;
  accommodationLocation: string;
  accommodationImage: string;
  accommodationType: string;
  fullName: string;
  phone: string;
  email: string;
  moveInDate: string;
  months: number;
  paymentMethod: string;
  monthlyRent: number;
  deposit: number;
  adminFee: number;
  totalDueNow: number;
  remainingRent: number;
  totalRent: number;
}

const paymentLabels: Record<string, string> = {
  cashsend: "FNB CashSend",
  ewallet: "eWallet",
  capitec_pay: "Capitec Pay",
  bank_transfer: "Bank Transfer (EFT)",
};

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
          className="bg-[#007A4D] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#006040] transition-colors"
        >
          Find a Place
        </Link>
      </div>
    );
  }

  const whatsappMsg = encodeURIComponent(
    `Hi! I just booked ${data.accommodationTitle} (Ref: ${data.bookingId}). I'd like to arrange my deposit payment of ${formatZAR(data.totalDueNow)} via ${paymentLabels[data.paymentMethod] || data.paymentMethod}. My name is ${data.fullName}.`
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-[#007A4D]"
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
          Spot Secured!
        </h1>
        <p className="text-gray-600 text-lg">
          Your place is reserved. Now send your deposit to confirm. Details below.
        </p>
      </div>

      {/* Booking Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-[#007A4D] to-[#002395] px-6 py-4 text-white flex items-center justify-between">
          <div>
            <p className="text-sm text-green-200">Booking Reference</p>
            <p className="text-xl font-bold tracking-wider">{data.bookingId}</p>
          </div>
          <div className="bg-[#FFB612] text-gray-900 px-4 py-2 rounded-full text-sm font-bold">
            Awaiting Payment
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
                Tenant: {data.fullName}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gray-50 rounded-xl p-4 mb-6">
            <div>
              <p className="text-xs text-gray-500">Move-in</p>
              <p className="font-semibold text-gray-900 text-sm">
                {new Date(data.moveInDate + "T00:00:00").toLocaleDateString("en-ZA", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="font-semibold text-gray-900 text-sm">
                {data.months} month{data.months > 1 ? "s" : ""}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Monthly Rent</p>
              <p className="font-semibold text-gray-900 text-sm">
                {formatZAR(data.monthlyRent)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Payment Method</p>
              <p className="font-semibold text-gray-900 text-sm">
                {paymentLabels[data.paymentMethod] || data.paymentMethod}
              </p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900">Payment Breakdown</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                Deposit (counts towards rent)
              </span>
              <span className="font-medium text-[#007A4D]">
                {formatZAR(data.deposit)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Admin fee (once-off)</span>
              <span className="font-medium">{formatZAR(data.adminFee)}</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between">
              <span className="font-bold text-gray-900">Total due now</span>
              <span className="text-xl font-bold text-[#007A4D]">
                {formatZAR(data.totalDueNow)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Remaining rent (due before move-in)</span>
              <span>{formatZAR(data.remainingRent)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Instructions */}
      <div className="bg-[#FFB612]/10 rounded-2xl border border-[#FFB612]/30 p-6 mb-8">
        <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-[#FFB612]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          How to Pay Your Deposit
        </h3>
        <ol className="space-y-3 text-sm text-gray-700">
          <li className="flex gap-3">
            <span className="w-6 h-6 bg-[#007A4D] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <span>
              Send <strong>{formatZAR(data.totalDueNow)}</strong> via{" "}
              <strong>{paymentLabels[data.paymentMethod] || data.paymentMethod}</strong>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 bg-[#007A4D] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <span>
              Use reference: <strong>{data.bookingId}</strong>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 bg-[#007A4D] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <span>
              Send proof of payment via WhatsApp to confirm your booking
            </span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 bg-[#007A4D] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">4</span>
            <span>
              Pay remaining <strong>{formatZAR(data.remainingRent)}</strong> before
              move-in date
            </span>
          </li>
        </ol>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#20bd5a] transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Send Proof of Payment via WhatsApp
        </a>
        <Link
          href="/accommodations"
          className="border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors text-center"
        >
          Browse More Places
        </Link>
      </div>
    </div>
  );
}
