"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageCircle, ArrowUpRight, Sparkles, Star } from "lucide-react";
import { ProductItem, useSiteData, getWhatsAppUrlFromNumber } from "@/lib/siteDataContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ProductItem;
  index: number;
  priority?: boolean;
}

export function ProductCard({ product, index, priority = false }: ProductCardProps) {
  const siteData = useSiteData();
  const whatsappNumber = siteData.content?.common?.whatsappNumber ?? "+94 77 123 4567";
  
  const name = product.name ?? "";
  const price = product.price ?? "";
  const originalPrice = product.originalPrice ?? "";
  const imageUrl = product.imageUrl ?? "";
  const category = product.category ?? "";
  const description = product.description ?? "";
  const badge = product.badge ?? "";
  const rating = product.rating ?? "5.0";
  const reviewsCount = product.reviewsCount ?? "100";
  const sizes = product.sizes ?? "";
  const orderButtonText = product.orderButtonText ?? "Order on WhatsApp";

  const message = price 
    ? `Hi! I'm interested in the ${name} (${price}). Can you provide more details on sizing and availability?`
    : `Hi! I'm interested in the ${name}. Can you provide more details?`;
  const whatsappUrl = getWhatsAppUrlFromNumber(whatsappNumber, message);

  return (
    <div
      className="group relative flex flex-col justify-between bg-stone-50/60 rounded-2xl border border-stone-200/80 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 hover:border-stone-300"
      data-preview-item-path={`products[${index}]`}
    >
      {/* Top Image Section */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100"
        data-preview-field-path={`products[${index}].imageUrl`}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name || "Shoe"}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">
            No image
          </div>
        )}

        {/* Badge */}
        {badge ? (
          <div className="absolute top-3 left-3 z-10">
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full shadow-sm bg-amber-100 text-amber-900 border border-amber-200"
              )}
              data-preview-field-path={`products[${index}].badge`}
            >
              <Sparkles className="w-3 h-3" />
              {badge}
            </span>
          </div>
        ) : null}

        {/* Category Tag */}
        {category ? (
          <div className="absolute bottom-3 left-3 z-10">
            <span
              className="text-[11px] font-medium tracking-wide uppercase bg-black/60 backdrop-blur-md text-stone-100 px-2.5 py-0.5 rounded-md"
              data-preview-field-path={`products[${index}].category`}
            >
              {category}
            </span>
          </div>
        ) : null}

        {/* Quick WhatsApp Inquiry Overlay Button on image */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inquire about ${name} on WhatsApp`}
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
            <span className="text-xs font-medium text-stone-800" data-preview-field-path={`products[${index}].rating`}>
              {rating}
            </span>
            <span className="text-xs text-stone-400">
              (<span data-preview-field-path={`products[${index}].reviewsCount`}>{reviewsCount}</span>)
            </span>
          </div>

          {/* Product Title */}
          <h3
            className="font-semibold text-base sm:text-lg text-stone-900 line-clamp-1 group-hover:text-emerald-800 transition-colors"
            data-preview-field-path={`products[${index}].name`}
          >
            {name}
          </h3>

          {/* Short Description */}
          <p
            className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-1 leading-relaxed"
            data-preview-field-path={`products[${index}].description`}
          >
            {description}
          </p>

          {/* Sizes preview */}
          {sizes ? (
            <div className="mt-2.5 flex items-center gap-1 text-[11px] text-stone-500">
              <span className="font-medium text-stone-600">Sizes:</span>
              <span data-preview-field-path={`products[${index}].sizes`}>{sizes}</span>
            </div>
          ) : null}

          {/* Price placed right above the bottom WhatsApp action button */}
          <div className="mt-3.5 pt-3 border-t border-stone-200/80 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-stone-400 font-medium">Price</span>
            <div className="flex items-baseline gap-2">
              {originalPrice ? (
                <span
                  className="text-xs text-stone-400 line-through"
                  data-preview-field-path={`products[${index}].originalPrice`}
                >
                  {originalPrice}
                </span>
              ) : null}
              <span
                className="font-bold text-lg text-stone-950"
                data-preview-field-path={`products[${index}].price`}
              >
                {price}
              </span>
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
            <span data-preview-field-path={`products[${index}].orderButtonText`}>{orderButtonText}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
