"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteData } from "@/lib/siteDataContext";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  const siteData = useSiteData();
  const home = siteData.content?.home;
  const products = Array.isArray(siteData.content?.products) ? siteData.content.products : [];
  const featured = products.slice(0, 4);

  const enabledPages = siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ?? ["home", "shop", "about_us", "contact"];
  const shopIsEnabled = enabledPages.includes("shop");

  const eyebrow = home?.featuredEyebrow ?? "Our Collection";
  const heading = home?.featuredHeading ?? "Made to Move With You";
  const description = home?.featuredDescription ?? "Curated everyday silhouettes designed for seamless balance between style, versatility, and anatomical support.";
  const viewAllText = home?.featuredViewAllText ?? "View All Shoes";

  return (
    <section className="py-16 sm:py-24 bg-stone-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <span
              className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block"
              data-preview-field-path="home.featuredEyebrow"
            >
              {eyebrow}
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-950"
              data-preview-field-path="home.featuredHeading"
            >
              {heading}
            </h2>
            <p
              className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed"
              data-preview-field-path="home.featuredDescription"
            >
              {description}
            </p>
          </div>

          {shopIsEnabled ? (
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-emerald-700 transition-colors group self-start md:self-auto"
              data-target-page="shop"
            >
              <span data-preview-field-path="home.featuredViewAllText">{viewAllText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, idx) => (
            <ProductCard
              key={product.id ?? `featured-${idx}`}
              product={product}
              index={idx}
              priority={idx === 0}
            />
          ))}
        </div>

        {/* Bottom CTA on mobile */}
        {shopIsEnabled ? (
          <div className="mt-10 text-center md:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-black transition-colors"
              data-target-page="shop"
            >
              <span data-preview-field-path="home.featuredViewAllText">{viewAllText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
