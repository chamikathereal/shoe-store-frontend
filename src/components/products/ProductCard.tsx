"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageCircle, ArrowUpRight, Sparkles, Star } from "lucide-react";
import { Product } from "@/lib/products-data";
import { getProductInquiryUrl } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const whatsappUrl = getProductInquiryUrl(product.name, product.price);

  return (
    <div
      className="group relative flex flex-col justify-between bg-stone-50/60 rounded-2xl border border-stone-200/80 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 hover:border-stone-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Section */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full shadow-sm",
                product.badge === "Bestseller" && "bg-amber-100 text-amber-900 border border-amber-200",
                product.badge === "Trending" && "bg-rose-100 text-rose-900 border border-rose-200",
                product.badge === "New Arrival" && "bg-emerald-100 text-emerald-900 border border-emerald-200",
                product.badge === "Limited" && "bg-purple-100 text-purple-900 border border-purple-200"
              )}
            >
              <Sparkles className="w-3 h-3" />
              {product.badge}
            </span>
          </div>
        )}

        {/* Category Tag */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="text-[11px] font-medium tracking-wide uppercase bg-black/60 backdrop-blur-md text-stone-100 px-2.5 py-0.5 rounded-md">
            {product.category}
          </span>
        </div>

        {/* Quick WhatsApp Inquiry Overlay Button on image */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inquire about ${product.name} on WhatsApp`}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-stone-700 hover:text-emerald-600 hover:bg-white shadow-sm flex items-center justify-center transition-all duration-200 opacity-90 group-hover:opacity-100"
        >
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-medium text-stone-800">{product.rating}</span>
            <span className="text-xs text-stone-400">({product.reviewsCount})</span>
          </div>

          {/* Product Title */}
          <h3 className="font-semibold text-base sm:text-lg text-stone-900 line-clamp-1 group-hover:text-emerald-800 transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-1 leading-relaxed">
            {product.description}
          </p>

          {/* Sizes preview */}
          <div className="mt-2.5 flex items-center gap-1 text-[11px] text-stone-500">
            <span className="font-medium text-stone-600">Sizes:</span>
            <span>{product.sizes[0]} - {product.sizes[product.sizes.length - 1]} EU</span>
          </div>

          {/* Price placed right above the bottom WhatsApp action button */}
          <div className="mt-3.5 pt-3 border-t border-stone-200/80 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-stone-400 font-medium">Price</span>
            <div className="flex items-baseline gap-2">
              {product.originalPrice && (
                <span className="text-xs text-stone-400 line-through">{product.originalPrice}</span>
              )}
              <span className="font-bold text-lg text-stone-950">{product.price}</span>
            </div>
          </div>
        </div>

        {/* WhatsApp Button at the card bottom */}
        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-emerald-600/20 active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4 fill-current/10" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
