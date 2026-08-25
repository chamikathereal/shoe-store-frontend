"use client";

import React from "react";
import Link from "next/link";
import { Footprints, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { useSiteData, getWhatsAppUrlFromNumber } from "@/lib/siteDataContext";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function Footer() {
  const siteData = useSiteData();
  const common = siteData.content?.common;
  const enabledPages = (Array.isArray(siteData.requirements?.requiredPages)
    ? siteData.requirements.requiredPages
    : Array.isArray(siteData.template?.structure?.pages)
    ? siteData.template.structure.pages
    : ["home", "shop", "about_us", "contact"]) as string[];

  const brandTitle = String(common?.websiteTitle ?? siteData.merchant?.businessName ?? "AURA FOOTWEAR");
  const shortDesc = String(common?.shortDescription ?? siteData.merchant?.description ?? "");
  const phone = String(common?.phone ?? "+94 77 123 4567");
  const email = String(common?.email ?? "hello@aurafootwear.com");
  const location = String(common?.location ?? "Colombo, Sri Lanka");
  const whatsappNumber = String(common?.whatsappNumber ?? "+94 77 123 4567");
  const generalUrl = getWhatsAppUrlFromNumber(whatsappNumber, "Hi! I have an inquiry.");

  const pageNavMap: Record<string, { label: string; href: string }> = {
    home: {
      label: String(common?.navHome ?? "Home"),
      href: "/",
    },
    shop: {
      label: String(common?.navShop ?? "Shop Collection"),
      href: "/shop",
    },
    about_us: {
      label: String(common?.navAbout ?? "Our Story & Values"),
      href: "/about",
    },
    contact: {
      label: String(common?.navContact ?? "Contact & Support"),
      href: "/contact",
    },
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-stone-950">
                <Footprints className="w-4 h-4 text-stone-950 font-bold" />
              </div>
              <span
                className="font-extrabold tracking-tight text-lg text-white uppercase"
                data-preview-field-path="common.websiteTitle"
              >
                {brandTitle}
              </span>
            </Link>
            <p
              className="text-stone-400 text-xs sm:text-sm leading-relaxed"
              data-preview-field-path="common.shortDescription"
            >
              {shortDesc}
            </p>
            <div className="pt-1">
              <WhatsAppButton size="sm" variant="primary">
                Instant Chat
              </WhatsAppButton>
            </div>
          </div>

          {/* Quick Links (filtered) */}
          <div className="space-y-4">
            <h4
              className="text-xs font-bold tracking-widest text-stone-100 uppercase"
              data-preview-field-path="common.footerNavHeading"
            >
              {String(common?.footerNavHeading ?? "Navigation")}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {enabledPages.map((pageKey) => {
                const navItem = pageNavMap[pageKey];
                if (!navItem) return null;
                return (
                  <li key={pageKey}>
                    <Link
                      href={navItem.href}
                      className="hover:text-white transition-colors"
                      data-target-page={pageKey}
                    >
                      {pageKey === "home" && <span data-preview-field-path="common.navHome">{navItem.label}</span>}
                      {pageKey === "shop" && <span data-preview-field-path="common.navShop">{navItem.label}</span>}
                      {pageKey === "about_us" && <span data-preview-field-path="common.navAbout">{navItem.label}</span>}
                      {pageKey === "contact" && <span data-preview-field-path="common.navContact">{navItem.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Collections / Quick Links */}
          <div className="space-y-4">
            <h4
              className="text-xs font-bold tracking-widest text-stone-100 uppercase"
              data-preview-field-path="common.footerCollectionsHeading"
            >
              {String(common?.footerCollectionsHeading ?? "Collections")}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <li>Running & Athletic</li>
              <li>Minimalist Casuals</li>
              <li>Classic Leather</li>
              <li>Loafers & Slip-ons</li>
            </ul>
          </div>

          {/* Direct Contact info */}
          <div className="space-y-4">
            <h4
              className="text-xs font-bold tracking-widest text-stone-100 uppercase"
              data-preview-field-path="common.footerContactHeading"
            >
              {String(common?.footerContactHeading ?? "Direct Contact")}
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-400">
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={generalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  <span>WhatsApp: </span>
                  <span data-preview-field-path="common.whatsappNumber">{whatsappNumber}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <span data-preview-field-path="common.phone">{phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <span data-preview-field-path="common.email">{email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                <span data-preview-field-path="common.location">{location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p data-preview-field-path="common.footerCopyright">
            {String(common?.footerCopyright ?? `© ${new Date().getFullYear()} ${brandTitle}. All rights reserved.`)}
          </p>
          <div className="flex items-center gap-6">
            <span data-preview-field-path="common.footerBadge1">{String(common?.footerBadge1 ?? "WhatsApp Ordering Platform")}</span>
            <span>•</span>
            <span data-preview-field-path="common.footerBadge2">{String(common?.footerBadge2 ?? "Fast Islandwide Delivery")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
