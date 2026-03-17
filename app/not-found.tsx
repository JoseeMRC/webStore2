import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-gray-200">404</h1>
      <h2 className="text-2xl font-bold text-shopify-text mt-4">Page not found</h2>
      <p className="text-shopify-text-secondary mt-2 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-3 mt-8">
        <Link
          href="/"
          className="px-6 py-3 bg-shopify-text text-white rounded-md font-medium text-sm hover:bg-black transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/collections"
          className="px-6 py-3 border border-shopify-border text-shopify-text rounded-md font-medium text-sm hover:bg-shopify-bg transition-colors"
        >
          Browse Collections
        </Link>
      </div>
    </div>
  );
}
