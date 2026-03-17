import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function CollectionGrid() {
  const featured = collections.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-shopify-text">Shop by Collection</h2>
          <p className="text-shopify-text-secondary mt-1">Explore our curated collections</p>
        </div>
        <Link
          href="/collections"
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-shopify-green hover:underline"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Large first tile */}
        <Link
          href={`/collections/${featured[0].handle}`}
          className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group aspect-square"
        >
          <Image
            src={featured[0].image}
            alt={featured[0].title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-1">
              {featured[0].productCount} Products
            </p>
            <h3 className="text-2xl font-bold text-white">{featured[0].title}</h3>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white border-b border-white/50 hover:border-white transition-colors">
              Shop Now <ArrowRight size={14} />
            </span>
          </div>
        </Link>

        {/* Smaller tiles */}
        {featured.slice(1).map((col) => (
          <Link
            key={col.id}
            href={`/collections/${col.handle}`}
            className="relative overflow-hidden rounded-2xl group aspect-square"
          >
            <Image
              src={col.image}
              alt={col.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-base font-bold text-white leading-tight">{col.title}</h3>
              <span className="mt-1 text-xs font-medium text-white/80 flex items-center gap-1">
                Shop Now <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
