import { collections } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Collections",
  description: "Browse all our curated fashion collections",
};

export default function CollectionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-shopify-text">All Collections</h1>
        <p className="text-shopify-text-secondary mt-2">
          Explore our curated fashion collections
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.handle}`}
            className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
          >
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-xl font-bold text-white">{collection.title}</h2>
              <p className="text-white/70 text-sm mt-1 line-clamp-1">
                {collection.description}
              </p>
              <span className="mt-3 inline-block text-sm font-medium text-white border-b border-white/50 group-hover:border-white transition-colors">
                Shop {collection.productCount} products
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
