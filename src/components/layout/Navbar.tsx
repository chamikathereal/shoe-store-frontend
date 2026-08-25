"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, Footprints } from "lucide-react";
import { useSiteData, getWhatsAppUrlFromNumber } from "@/lib/siteDataContext";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const siteData = useSiteData();

  const common = siteData.content?.common;
  const enabledPages = (Array.isArray(siteData.requirements?.requiredPages)
    ? siteData.requirements.requiredPages
    : Array.isArray(siteData.template?.structure?.pages)
    ? siteData.template.structure.pages
    : ["home", "shop", "about_us", "contact"]) as string[];
  
  const brandTitle = String(common?.websiteTitle ?? siteData.merchant?.businessName ?? "AURA FOOTWEAR");
  const tagline = String(common?.tagline ?? "COLOMBO • FOOTWEAR");
  const logoUrl = typeof common?.logoUrl === "string" ? common.logoUrl : "";

  const pageNavMap: Record<string, { label: string; path: string; href: string }> = {
    home: {
      label: String(common?.navHome ?? "Home"),
      path: "common.navHome",
      href: "/",
    },
    shop: {
      label: String(common?.navShop ?? "Shop"),
      path: "common.navShop",
      href: "/shop",
    },
    about_us: {
      label: String(common?.navAbout ?? "About"),
      path: "common.navAbout",
      href: "/about",
    },
    contact: {
      label: String(common?.navContact ?? "Contact"),
      path: "common.navContact",
      href: "/contact",
    },
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const whatsappNumber = typeof common?.whatsappNumber === "string" ? common.whatsappNumber : "+94 77 123 4567";
  const generalUrl = getWhatsAppUrlFromNumber(whatsappNumber, "Hi! I'm browsing your shoe store.");

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs"
          : "bg-white/70 backdrop-blur-sm border-b border-stone-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-stone-900 flex items-center justify-center text-white transition-transform group-hover:scale-105 overflow-hidden">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  data-preview-field-path="common.logoUrl"
                />
              ) : (
                <Footprints className="w-5 h-5 text-emerald-400" />
              )}
            </div>
            <div className="flex flex-col">
              <span
                className="font-extrabold tracking-tight text-lg sm:text-xl text-stone-950 uppercase leading-none"
                data-preview-field-path="common.websiteTitle"
              >
                {brandTitle}
              </span>
              <span
                className="text-[10px] text-stone-500 tracking-wider font-medium"
                data-preview-field-path="common.tagline"
              >
                {tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (filtered by enabledPages) */}
          <nav className="hidden md:flex items-center gap-8">
            {enabledPages.map((pageKey) => {
              const navItem = pageNavMap[pageKey];
              if (!navItem) return null;
              const isActive = pathname === navItem.href;
              return (
                <Link
                  key={pageKey}
                  href={navItem.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? "text-stone-950 font-semibold"
                      : "text-stone-600 hover:text-stone-950"
                  }`}
                  data-target-page={pageKey}
                >
                  {pageKey === "home" && <span data-preview-field-path="common.navHome">{navItem.label}</span>}
                  {pageKey === "shop" && <span data-preview-field-path="common.navShop">{navItem.label}</span>}
                  {pageKey === "about_us" && <span data-preview-field-path="common.navAbout">{navItem.label}</span>}
                  {pageKey === "contact" && <span data-preview-field-path="common.navContact">{navItem.label}</span>}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-stone-900 rounded-full animate-in fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* WhatsApp CTA Action */}
          <div className="hidden md:flex items-center gap-3">
            <WhatsAppButton
              size="sm"
              variant="primary"
              fieldPath="common.headerCtaText"
            >
              {typeof common?.headerCtaText === "string" ? common.headerCtaText : "WhatsApp Us"}
            </WhatsAppButton>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <WhatsAppButton
              size="sm"
              variant="primary"
              icon={false}
              className="px-3 py-1.5 text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
            </WhatsAppButton>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg text-stone-700 hover:text-stone-950 hover:bg-stone-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-stone-800" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b border-stone-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-2">
            {enabledPages.map((pageKey) => {
              const navItem = pageNavMap[pageKey];
              if (!navItem) return null;
              const isActive = pathname === navItem.href;
              return (
                <Link
                  key={pageKey}
                  href={navItem.href}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "bg-stone-100 text-stone-950 font-semibold"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-950"
                  }`}
                  data-target-page={pageKey}
                >
                  {pageKey === "home" && <span data-preview-field-path="common.navHome">{navItem.label}</span>}
                  {pageKey === "shop" && <span data-preview-field-path="common.navShop">{navItem.label}</span>}
                  {pageKey === "about_us" && <span data-preview-field-path="common.navAbout">{navItem.label}</span>}
                  {pageKey === "contact" && <span data-preview-field-path="common.navContact">{navItem.label}</span>}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-stone-100 flex flex-col gap-2">
              <a
                href={generalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp ({typeof common?.phone === "string" ? common.phone : "+94 77 123 4567"})</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
