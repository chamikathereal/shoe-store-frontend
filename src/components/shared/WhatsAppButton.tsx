"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useSiteData, getWhatsAppUrlFromNumber } from "@/lib/siteDataContext";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  message?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  children?: React.ReactNode;
  className?: string;
  fieldPath?: string;
}

export function WhatsAppButton({
  message,
  variant = "primary",
  size = "md",
  icon = true,
  children,
  className,
  fieldPath,
  ...props
}: WhatsAppButtonProps) {
  const siteData = useSiteData();
  const rawNumber = siteData.content?.common?.whatsappNumber ?? "+94 77 123 4567";
  const defaultText = siteData.content?.common?.headerCtaText ?? "WhatsApp Us";
  const label = children ?? defaultText;
  const targetMessage = message ?? "Hi! I'm browsing your shoe store.";
  const url = getWhatsAppUrlFromNumber(rawNumber, targetMessage);

  const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer select-none active:scale-[0.98]";
  
  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-7 py-3.5 gap-2.5 font-semibold",
  };

  const variantStyles = {
    primary: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow-md hover:shadow-emerald-600/20",
    accent: "bg-stone-900 hover:bg-black text-white shadow-sm hover:shadow-md",
    secondary: "bg-stone-100 hover:bg-stone-200 text-stone-900",
    outline: "border border-stone-300 hover:border-stone-900 hover:bg-stone-50 text-stone-800",
    ghost: "text-stone-700 hover:text-stone-950 hover:bg-stone-100",
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {icon && <MessageCircle className={size === "sm" ? "w-3.5 h-3.5 fill-current/10" : size === "lg" ? "w-5 h-5" : "w-4 h-4"} />}
      {fieldPath === "common.headerCtaText" && <span data-preview-field-path="common.headerCtaText">{label}</span>}
      {fieldPath === "home.heroSecondaryCtaText" && <span data-preview-field-path="home.heroSecondaryCtaText">{label}</span>}
      {fieldPath === "home.ctaButtonText" && <span data-preview-field-path="home.ctaButtonText">{label}</span>}
      {fieldPath === "shop.bannerCtaText" && <span data-preview-field-path="shop.bannerCtaText">{label}</span>}
      {fieldPath === "shop.bottomBannerCtaText" && <span data-preview-field-path="shop.bottomBannerCtaText">{label}</span>}
      {fieldPath === "about.bottomCtaButtonText" && <span data-preview-field-path="about.bottomCtaButtonText">{label}</span>}
      {fieldPath === "contact.whatsappCardButtonText" && <span data-preview-field-path="contact.whatsappCardButtonText">{label}</span>}
      {!fieldPath && <span>{label}</span>}
    </a>
  );
}
