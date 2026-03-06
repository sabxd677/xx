import Link from "next/link";
import { notFound } from "next/navigation";
import { getAccommodation, accommodations } from "@/lib/data";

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

  const deposit = Math.round(
    accommodation.price * (accommodation.depositPercent / 100)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/accommodations" className="hover:text-primary-600">
          Accommodations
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
              <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                {accommodation.type}
              </span>
              <div className="flex items-center gap-1">
                <svg
                  className="w-4 h-4 text-warm-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-semibold">
                  {accommodation.rating}
                </span>
                <span className="text-sm text-gray-400">
                  ({accommodation.reviewCount} reviews)
                </span>
              </div>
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
              <span>{accommodation.location}</span>
            </div>
          </div>

          {/* Property Info */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "Bedrooms",
                value: accommodation.bedrooms,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                  </svg>
                ),
              },
              {
                label: "Bathrooms",
                value: accommodation.bathrooms,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                  </svg>
                ),
              },
              {
                label: "Max Guests",
                value: accommodation.maxGuests,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-gray-50 rounded-xl p-4 text-center"
              >
                <div className="text-primary-600 flex justify-center mb-2">
                  {item.icon}
                </div>
                <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                <p className="text-xs text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              About this place
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {accommodation.longDescription}
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {accommodation.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-lg px-4 py-3"
                >
                  <svg
                    className="w-4 h-4 text-primary-500 shrink-0"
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
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="mb-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">
                  ${accommodation.price}
                </span>
                <span className="text-gray-500">/night</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <svg
                  className="w-4 h-4 text-warm-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold">{accommodation.rating}</span>
                <span className="text-gray-400">
                  ({accommodation.reviewCount})
                </span>
              </div>
            </div>

            <div className="bg-primary-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-primary-800">
                  Deposit to secure
                </span>
                <span className="text-sm text-primary-600 font-semibold">
                  {accommodation.depositPercent}% of nightly rate
                </span>
              </div>
              <p className="text-3xl font-bold text-primary-700">${deposit}</p>
              <p className="text-xs text-primary-500 mt-1">
                Pay the remaining ${accommodation.price - deposit} at check-in
              </p>
            </div>

            <Link
              href={`/book/${accommodation.id}`}
              className="block w-full bg-primary-600 text-white text-center py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm"
            >
              Reserve with ${deposit} Deposit
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              Secure SSL encrypted payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
