"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getAccommodation, formatZAR, WHATSAPP_NUMBER } from "@/lib/data";

export default function BookClient({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const accommodation = getAccommodation(id);
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    idNumber: "",
    phone: "",
    email: "",
    moveInDate: "",
    months: 1,
    paymentMethod: "cashsend",
  });

  const [submitting, setSubmitting] = useState(false);

  if (!accommodation) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Place not found
        </h1>
        <Link href="/accommodations" className="text-[#007A4D] hover:underline">
          Browse accommodations
        </Link>
      </div>
    );
  }

  const totalDueNow = accommodation.deposit + accommodation.adminFee;
  const remainingRent = accommodation.monthlyRent - accommodation.deposit;
  const totalMonths = form.months;
  const totalRent = accommodation.monthlyRent * totalMonths;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const bookingId = `IK-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    const confirmationData = {
      bookingId,
      accommodationTitle: accommodation.title,
      accommodationLocation: `${accommodation.location}, ${accommodation.province}`,
      accommodationImage: accommodation.images[0],
      accommodationType: accommodation.type,
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      moveInDate: form.moveInDate,
      months: totalMonths,
      paymentMethod: form.paymentMethod,
      monthlyRent: accommodation.monthlyRent,
      deposit: accommodation.deposit,
      adminFee: accommodation.adminFee,
      totalDueNow,
      remainingRent,
      totalRent,
    };

    sessionStorage.setItem(
      "bookingConfirmation",
      JSON.stringify(confirmationData)
    );
    router.push("/confirmation");
  };

  const today = new Date().toISOString().split("T")[0];

  const paymentMethods = [
    {
      value: "cashsend",
      label: "FNB CashSend",
      desc: "Send to cellphone number",
    },
    {
      value: "ewallet",
      label: "eWallet",
      desc: "Absa, Nedbank, or Standard Bank",
    },
    {
      value: "capitec_pay",
      label: "Capitec Pay",
      desc: "Send via Capitec app",
    },
    {
      value: "bank_transfer",
      label: "Bank Transfer (EFT)",
      desc: "Direct deposit to account",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-[#007A4D]">Home</Link>
        <span>/</span>
        <Link
          href={`/accommodations/${accommodation.id}`}
          className="hover:text-[#007A4D]"
        >
          {accommodation.title}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Secure Your Spot</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Booking Form */}
        <div className="lg:col-span-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Secure Your Spot
          </h1>
          <p className="text-gray-500 mb-8">
            Fill in your details and choose how to pay your deposit. First come,
            first served!
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-green-100 text-[#007A4D] rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Your Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name (as per ID)
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Thabo Mokoena"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SA ID Number
                  </label>
                  <input
                    type="text"
                    name="idNumber"
                    required
                    value={form.idNumber}
                    onChange={handleChange}
                    placeholder="9001015009087"
                    maxLength={13}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cellphone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="081 234 5678"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="thabo@email.co.za"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Move-in Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-green-100 text-[#007A4D] rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Move-in Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preferred Move-in Date
                  </label>
                  <input
                    type="date"
                    name="moveInDate"
                    required
                    min={today}
                    value={form.moveInDate}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    How many months? (30 days per month)
                  </label>
                  <select
                    name="months"
                    value={form.months}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#007A4D] focus:border-transparent"
                  >
                    {[1, 2, 3, 6, 12].map((m) => (
                      <option key={m} value={m}>
                        {m} month{m > 1 ? "s" : ""} ({m * 30} days)
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-400 mt-1">
                    You can always extend month-to-month after your initial period
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-green-100 text-[#007A4D] rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Payment Method for Deposit
              </h2>

              <div className="bg-[#FFB612]/10 rounded-xl p-4 mb-4 flex items-start gap-3 border border-[#FFB612]/20">
                <svg
                  className="w-5 h-5 text-[#FFB612] shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-sm text-gray-700">
                  You&apos;re paying <strong>{formatZAR(totalDueNow)}</strong> now
                  ({formatZAR(accommodation.deposit)} deposit +{" "}
                  {formatZAR(accommodation.adminFee)} admin fee). Your deposit
                  counts towards your first month&apos;s rent!
                </p>
              </div>

              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <label
                    key={method.value}
                    className={`flex items-center gap-4 border-2 rounded-xl p-4 cursor-pointer transition-colors ${
                      form.paymentMethod === method.value
                        ? "border-[#007A4D] bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={form.paymentMethod === method.value}
                      onChange={handleChange}
                      className="accent-[#007A4D]"
                    />
                    <div>
                      <p className="font-semibold text-sm text-gray-900">
                        {method.label}
                      </p>
                      <p className="text-xs text-gray-500">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#007A4D] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#006040] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <svg
                    className="animate-spin w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  Confirm &amp; Get Payment Details ({formatZAR(totalDueNow)})
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="h-44 overflow-hidden">
              <img
                src={accommodation.images[0]}
                alt={accommodation.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-1">
                {accommodation.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                {accommodation.location}, {accommodation.province}
              </p>

              <div className="space-y-3 border-t border-gray-100 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Monthly rent
                  </span>
                  <span className="font-medium">
                    {formatZAR(accommodation.monthlyRent)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Duration
                  </span>
                  <span className="font-medium">
                    {totalMonths} month{totalMonths > 1 ? "s" : ""} ({totalMonths * 30} days)
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                    Due now to secure
                  </p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Deposit (towards rent)</span>
                    <span className="font-medium text-[#007A4D]">
                      {formatZAR(accommodation.deposit)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">Admin fee (once-off)</span>
                    <span className="font-medium">
                      {formatZAR(accommodation.adminFee)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 mt-4 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-gray-900">Total due now</span>
                  <span className="text-2xl font-bold text-[#007A4D]">
                    {formatZAR(totalDueNow)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Remaining {formatZAR(remainingRent)} rent due before move-in
                </p>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 text-sm text-[#25D366] hover:underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Need help? WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
