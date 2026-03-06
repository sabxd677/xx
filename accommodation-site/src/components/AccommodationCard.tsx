import Link from "next/link";
import { Accommodation } from "@/types/accommodation";

export default function AccommodationCard({
  accommodation,
}: {
  accommodation: Accommodation;
}) {
  const deposit = Math.round(
    accommodation.price * (accommodation.depositPercent / 100)
  );

  return (
    <Link href={`/accommodations/${accommodation.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative h-64 overflow-hidden">
          <img
            src={accommodation.images[0]}
            alt={accommodation.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full capitalize">
              {accommodation.type}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {accommodation.depositPercent}% deposit
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
              {accommodation.title}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <svg
                className="w-4 h-4 text-warm-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">
                {accommodation.rating}
              </span>
              <span className="text-xs text-gray-400">
                ({accommodation.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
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
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {accommodation.location}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
            <span>{accommodation.bedrooms} bed{accommodation.bedrooms > 1 ? "s" : ""}</span>
            <span>{accommodation.bathrooms} bath{accommodation.bathrooms > 1 ? "s" : ""}</span>
            <span>Up to {accommodation.maxGuests} guests</span>
          </div>

          <div className="flex items-end justify-between border-t border-gray-100 pt-4">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                ${accommodation.price}
                <span className="text-sm font-normal text-gray-500">
                  /night
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Secure with</p>
              <p className="text-lg font-bold text-primary-600">
                ${deposit} deposit
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
