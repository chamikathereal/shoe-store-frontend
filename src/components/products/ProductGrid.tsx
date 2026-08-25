"use client";

import React, { useState, useMemo } from "react";
import { ProductItem, useSiteData } from "@/lib/siteDataContext";
import { ProductCard } from "./ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";

interface ProductGridProps {
  products: ProductItem[];
  showFilters?: boolean;
  title?: string;
  subtitle?: string;
}

export function ProductGrid({
  products,
  showFilters = true,
  title,
  subtitle,
}: ProductGridProps) {
  const siteData = useSiteData();
  const shopContent = siteData.content?.shop;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    products.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const pCat = p.category ?? "";
      const pName = p.name ?? "";
      const pDesc = p.description ?? "";
      const matchesCategory =
        selectedCategory === "All" || pCat.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        pName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pCat.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="text-center max-w-2xl mx-auto mb-10">
          {subtitle && (
            <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase mb-2">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              {title}
            </h2>
          )}
        </div>
      )}

      {showFilters && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Category tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-stone-900 text-white shadow-sm"
                    : "bg-stone-100 hover:bg-stone-200 text-stone-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder={shopContent?.searchPlaceholder ?? "Search shoes..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-xs sm:text-sm text-stone-900 rounded-full border border-stone-200 focus:border-stone-400 focus:outline-none transition-all placeholder:text-stone-400"
            />
          </div>
        </div>
      )}

      {/* Grid container with list marker */}
      <div
        className="min-h-32"
        data-preview-list-path="products"
      >
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id ?? `product-${index}`}
                product={product}
                index={index}
                priority={index < 4}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-stone-50 rounded-2xl border border-dashed border-stone-300">
            <SlidersHorizontal className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <h4
              className="font-semibold text-stone-700 text-lg"
              data-preview-field-path="shop.noResultsTitle"
            >
              {shopContent?.noResultsTitle ?? "No shoes match your filter"}
            </h4>
            <p
              className="text-stone-500 text-sm mt-1 mb-4"
              data-preview-field-path="shop.noResultsDescription"
            >
              {shopContent?.noResultsDescription ?? "Try resetting filters or search for another model."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 bg-stone-900 text-white text-xs font-medium rounded-full hover:bg-stone-800 transition-colors"
            >
              <span data-preview-field-path="shop.filterResetText">
                {shopContent?.filterResetText ?? "Reset Filters"}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
