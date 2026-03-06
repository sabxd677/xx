import Link from "next/link";
import { notFound } from "next/navigation";
import { getAccommodation, accommodations, formatZAR, WHATSAPP_NUMBER } from "@/lib/data";

export function generateStaticParams() {
  return accommodations.map((a) => ({ id: a.id }));
}

export default async function AccommodationDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const accommodation = getAccommodation(id);
  if (!accommodation) notFound();

  const whatsappMsg = encodeURIComponent(
    `Hi! I'm interested in: ${accommodation.title} (${formatZAR(accommodation.monthlyRent)}/month). Is it still available?`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#007A4D]">Home</Link>
        <span>/</span>
        <Link href="/accommodations" className="hover:text-[#007A4D]">
          Find a Place
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{accommodation.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Images & Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 rounded-2xl overflow-hidden h-80">
              <img
                src={accommodation.images[0]}
                alt={accommodation.title}
                className="w-full h-full object-cover"
              />
            </div>
            {accommodation.images.slice(1).map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden h-48">
                <img
                  src={img}
                  alt={`${accommodation.title} ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Title & Meta */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-green-100 text-[#007A4D] text-xs font-semibold px-3 py-1 rounded-full capitalize">
                {accommodation.type}
              </span>
              {accommodation.available && (
                <span className="bg-[#007A4D] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Available Now
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              {accommodation.title}
            </h1>
            <div className="flex items-center gap-1 text-gray-500">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{accommodation.location}, {accommodation.province}</span>
            </div>
          </div>

          {/* Property Info */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Bedrooms", value: accommodation.bedrooms },
              { label: "Bathrooms", value: accommodation.bathrooms > 0 ? accommodation.bathrooms : "Shared" },
              { label: "Max Occupants", value: accommodation.maxOccupants },
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                <p className="text-xs text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">About this place</h2>
            <p className="text-gray-600 leading-relaxed">
              {accommodation.longDescription}
            </p>
          </div>

          {/* Rental Terms */}
          <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Rental Terms</h2>
            <ul className="space-y-3">
              {[
                "30-day rental period with option to extend month-to-month",
                `Deposit of ${formatZAR(accommodation.deposit)} counts towards your first month's rent`,
                `Admin fee of ${formatZAR(accommodation.adminFee)} to secure the room (once-off)`,
                "First come, first served — pay deposit to lock in your spot",
                "Deposit + admin fee due upfront via CashSend, eWallet, or EFT",
                `Remaining balance of ${formatZAR(accommodation.monthlyRent - accommodation.deposit)} due before move-in`,
              ].map((term, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <svg className="w-5 h-5 text-[#007A4D] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {term}
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Included</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {accommodation.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-lg px-4 py-3"
                >
                  <svg
                    className="w-4 h-4 text-[#007A4D] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Price Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatZAR(accommodation.monthlyRent)}
                  </span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-xs text-gray-400">30-day rental, extendable</p>
              </div>

              {/* Deposit breakdown */}
              <div className="bg-[#FFB612]/10 rounded-xl p-4 mb-4 border border-[#FFB612]/20">
                <p className="text-sm font-bold text-gray-900 mb-3">To secure this place:</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Deposit (towards rent)</span>
                    <span className="font-semibold">{formatZAR(accommodation.deposit)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Admin fee (once-off)</span>
                    <span className="font-semibold">{formatZAR(accommodation.adminFee)}</span>
                  </div>
                  <div className="border-t border-[#FFB612]/30 pt-2 flex justify-between">
                    <span className="font-bold text-gray-900">Total due now</span>
                    <span className="font-bold text-[#007A4D] text-lg">
                      {formatZAR(accommodation.deposit + accommodation.adminFee)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-3 mb-4 text-xs text-gray-500">
                <p>
                  <strong>Remaining rent:</strong>{" "}
                  {formatZAR(accommodation.monthlyRent - accommodation.deposit)} due
                  before move-in
                </p>
              </div>

              <Link
                href={`/book/${accommodation.id}`}
                className="block w-full bg-[#007A4D] text-white text-center py-4 rounded-xl text-lg font-semibold hover:bg-[#006040] transition-colors shadow-sm mb-3"
              >
                Secure with {formatZAR(accommodation.deposit + accommodation.adminFee)}
              </Link>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 rounded-xl font-semibold hover:bg-[#20bd5a] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ask on WhatsApp
              </a>

              <p className="text-center text-xs text-gray-400 mt-3">
                First come, first served!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
