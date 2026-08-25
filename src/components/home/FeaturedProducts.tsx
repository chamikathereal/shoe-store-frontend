import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/lib/products-data";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  return (
    <section className="py-16 sm:py-24 bg-stone-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block">
              Our Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-950">
              Made to Move With You
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Curated everyday silhouettes designed for seamless balance between style, versatility, and anatomical support.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-emerald-700 transition-colors group self-start md:self-auto"
          >
            <span>View All Shoes</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx === 0} />
          ))}
        </div>

        {/* Bottom CTA on mobile */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-black transition-colors"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
