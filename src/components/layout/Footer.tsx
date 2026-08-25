import React from "react";
import Link from "next/link";
import { Footprints, MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig, getGeneralInquiryUrl } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function Footer() {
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
              <span className="font-extrabold tracking-tight text-lg text-white uppercase">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Modern, comfortable footwear crafted for everyday movement. Direct WhatsApp ordering with fast, friendly support.
            </p>
            <div className="pt-1">
              <WhatsAppButton size="sm" variant="primary">
                Instant Chat
              </WhatsAppButton>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-stone-100 uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Story & Values
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-stone-100 uppercase">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Running & Athletic
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Minimalist Casuals
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Classic Leather
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Loafers & Slip-ons
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-stone-100 uppercase">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-400">
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={getGeneralInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  WhatsApp: {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>WhatsApp Ordering Platform</span>
            <span>•</span>
            <span>Fast Islandwide Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
