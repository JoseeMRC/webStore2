"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "New Season Essentials",
    subtitle: "Elevate your wardrobe with our spring collection",
    cta: "Shop New Arrivals",
    href: "/collections/new-arrivals",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
    align: "left",
    theme: "dark",
  },
  {
    id: 2,
    title: "Crafted for You",
    subtitle: "Premium cashmere and silk pieces for the discerning wardrobe",
    cta: "Explore Women's",
    href: "/collections/womens-clothing",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80",
    align: "right",
    theme: "light",
  },
  {
    id: 3,
    title: "The Modern Man",
    subtitle: "Sharp tailoring meets effortless everyday style",
    cta: "Shop Men's",
    href: "/collections/mens-clothing",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1600&q=80",
    align: "left",
    theme: "dark",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  });

  const slide = slides[current];

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] overflow-hidden bg-gray-900">
      {/* Background Image */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
          <div
            className={`absolute inset-0 ${
              s.theme === "dark"
                ? "bg-gradient-to-r from-black/60 via-black/30 to-transparent"
                : "bg-gradient-to-l from-black/60 via-black/30 to-transparent"
            }`}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div
            className={`max-w-lg ${
              slide.align === "right" ? "ml-auto text-right" : ""
            }`}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3"
              style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.3s 0.2s" }}
            >
              Spring / Summer 2025
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold text-white leading-tight"
              style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.3s 0.3s" }}
            >
              {slide.title}
            </h1>
            <p
              className="mt-4 text-lg text-white/80"
              style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.3s 0.4s" }}
            >
              {slide.subtitle}
            </p>
            <div
              className={`mt-8 flex gap-3 ${slide.align === "right" ? "justify-end" : ""}`}
              style={{ opacity: isTransitioning ? 0 : 1, transition: "opacity 0.3s 0.5s" }}
            >
              <Link
                href={slide.href}
                className="px-7 py-3.5 bg-white text-shopify-text font-semibold rounded-md hover:bg-gray-100 transition-colors text-sm"
              >
                {slide.cta}
              </Link>
              <Link
                href="/collections/sale"
                className="px-7 py-3.5 border border-white/50 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm"
              >
                Shop Sale
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
