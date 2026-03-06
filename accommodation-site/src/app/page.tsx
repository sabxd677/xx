import Link from "next/link";
import { getFeaturedAccommodations } from "@/lib/data";
import AccommodationCard from "@/components/AccommodationCard";
import SAFlag from "@/components/SAFlag";

export default function Home() {
  const featured = getFeaturedAccommodations();

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#007A4D] via-[#005a38] to-[#002395] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFB612] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
              <SAFlag className="w-6 h-4" />
              Trusted across Mzansi &mdash; First come, first served!
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Find Your{" "}
              <span className="text-[#FFB612]">iKhaya</span>
              <span className="block text-green-200">
                Affordable Rentals in SA
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-green-100 mb-8 leading-relaxed max-w-2xl">
              Browse rooms, flats &amp; houses across South Africa. Pay your deposit
              via <strong>CashSend</strong>, <strong>eWallet</strong>, or{" "}
              <strong>bank transfer</strong> to secure your spot. Deposit counts
              towards your first month&apos;s rent!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/accommodations"
                className="bg-[#FFB612] text-gray-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-[#e5a40f] transition-colors shadow-lg text-center"
              >
                Find a Place Now
              </Link>
              <a
                href="#how-it-works"
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors text-center"
              >
                How It Works
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-green-200">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp us anytime
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#FFB612]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                CashSend &amp; eWallet accepted
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps to secure your accommodation. No agents, no
              hassle &mdash; just straightforward rentals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Browse & Choose",
                description:
                  "Find rooms, flats, cottages, and houses across Gauteng, Western Cape, KZN, and more. Filter by price, type, and location.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Pay Deposit via CashSend",
                description:
                  "Secure your spot by sending your deposit via FNB CashSend, Capitec eWallet, or bank transfer. Your deposit counts towards your first month's rent!",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Move In (30 Days)",
                description:
                  "Pay the remaining balance and the admin fee, then move in! Your rental is for 30 days with the option to extend month-to-month.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-gray-50 rounded-2xl p-8 text-center group hover:bg-green-50 transition-colors"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#007A4D] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <div className="w-16 h-16 bg-green-100 text-[#007A4D] rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-green-200 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deposit Info Banner */}
      <section className="py-12 bg-[#FFB612]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-[#FFB612]/30 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Deposit Pricing &mdash; Your Deposit Counts Towards Rent!
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { rent: "R6,000", deposit: "R1,000", type: "Flats & Houses", color: "border-[#007A4D]" },
                { rent: "R2,000 - R4,500", deposit: "R500 - R700", type: "Cottages & Bachelors", color: "border-[#FFB612]" },
                { rent: "R1,200 - R1,800", deposit: "R200", type: "Rooms & Sharing", color: "border-[#DE3831]" },
              ].map((tier) => (
                <div
                  key={tier.type}
                  className={`border-2 ${tier.color} rounded-xl p-6 text-center`}
                >
                  <p className="text-sm font-medium text-gray-500 mb-1">{tier.type}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{tier.deposit}</p>
                  <p className="text-sm text-gray-500">deposit</p>
                  <div className="border-t border-gray-100 mt-3 pt-3">
                    <p className="text-sm text-gray-600">
                      Rent from <strong>{tier.rent}</strong>/month
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-6">
              All deposits count towards your first month&apos;s rent + a small admin
              fee to secure the room. <strong>First come, first served!</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Featured Accommodations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Available Now
              </h2>
              <p className="text-lg text-gray-600">
                Popular spots across South Africa &mdash; grab yours before someone
                else does!
              </p>
            </div>
            <Link
              href="/accommodations"
              className="hidden sm:inline-flex items-center gap-2 text-[#007A4D] font-semibold hover:text-[#005a38] transition-colors"
            >
              View All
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.map((acc) => (
              <AccommodationCard key={acc.id} accommodation={acc} />
            ))}
          </div>
          <div className="sm:hidden mt-8 text-center">
            <Link
              href="/accommodations"
              className="inline-flex items-center gap-2 bg-[#007A4D] text-white px-6 py-3 rounded-full font-semibold"
            >
              View All Places
            </Link>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#007A4D] to-[#002395] rounded-3xl p-8 sm:p-12 text-white text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Easy Payment Methods
            </h2>
            <p className="text-green-100 max-w-2xl mx-auto mb-8 text-lg">
              We accept the payment methods that work for you. No credit card
              needed &mdash; just send your deposit and you&apos;re sorted!
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { name: "FNB CashSend", desc: "Send to cellphone" },
                { name: "Capitec Pay", desc: "Quick & easy" },
                { name: "eWallet", desc: "Any bank" },
                { name: "Bank Transfer", desc: "EFT / Direct" },
              ].map((method) => (
                <div key={method.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="font-bold text-sm">{method.name}</p>
                  <p className="text-green-200 text-xs mt-1">{method.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
