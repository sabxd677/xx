import Link from "next/link";
import { Accommodation } from "@/types/accommodation";
import { formatZAR } from "@/lib/data";

export default function AccommodationCard({
  accommodation,
}: {
  accommodation: Accommodation;
}) {
  return (
    <Link href={`/accommodations/${accommodation.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="relative h-56 overflow-hidden">
          <img
            src={accommodation.images[0]}
            alt={accommodation.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full capitalize">
              {accommodation.type}
            </span>
            {accommodation.available && (
              <span className="bg-[#007A4D] text-white text-xs font-semibold px-3 py-1 rounded-full">
                Available Now
              </span>
            )}
          </div>
          <div className="absolute bottom-3 right-3">
            <span className="bg-[#FFB612] text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
              {formatZAR(accommodation.deposit)} deposit
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#007A4D] transition-colors mb-1">
            {accommodation.title}
          </h3>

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
            {accommodation.location}, {accommodation.province}
          </div>

          <p className="text-sm text-gray-500 mb-4 line-clamp-2">
            {accommodation.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
            <span>{accommodation.bedrooms} bed{accommodation.bedrooms !== 1 ? "s" : ""}</span>
            {accommodation.bathrooms > 0 && (
              <span>{accommodation.bathrooms} bath{accommodation.bathrooms !== 1 ? "s" : ""}</span>
            )}
            <span>Max {accommodation.maxOccupants}</span>
          </div>

          <div className="flex items-end justify-between border-t border-gray-100 pt-4">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {formatZAR(accommodation.monthlyRent)}
                <span className="text-sm font-normal text-gray-500">
                  /month
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Secure with</p>
              <p className="text-lg font-bold text-[#007A4D]">
                {formatZAR(accommodation.deposit)}
              </p>
              <p className="text-[10px] text-gray-400">
                + {formatZAR(accommodation.adminFee)} admin fee
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
