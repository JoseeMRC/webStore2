import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Sale banner */}
        <Link
          href="/collections/sale"
          className="group relative overflow-hidden rounded-2xl aspect-[16/9] md:aspect-auto md:min-h-[280px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=80"
            alt="Sale"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-red-300 mb-2">
              Limited Time
            </span>
            <h3 className="text-3xl font-bold text-white">Up to 40% Off</h3>
            <p className="text-white/70 mt-2 text-sm">Selected styles. While stocks last.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/50 w-fit group-hover:border-white transition-colors">
              Shop Sale <ArrowRight size={14} />
            </span>
          </div>
        </Link>

        {/* Right: New season */}
        <Link
          href="/collections/new-arrivals"
          className="group relative overflow-hidden rounded-2xl aspect-[16/9] md:aspect-auto md:min-h-[280px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80"
            alt="New Arrivals"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-shopify-text/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-green-300 mb-2">
              Just Dropped
            </span>
            <h3 className="text-3xl font-bold text-white">New Arrivals</h3>
            <p className="text-white/70 mt-2 text-sm">Fresh styles added weekly</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/50 w-fit group-hover:border-white transition-colors">
              Explore Now <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
