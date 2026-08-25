"use client";

import React from "react";
import { MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { useSiteData } from "@/lib/siteDataContext";

export function WhatsAppCTA() {
  const siteData = useSiteData();
  const home = siteData.content?.home;
  const common = siteData.content?.common;

  const eyebrow = home?.ctaEyebrow ?? "Direct WhatsApp Ordering";
  const heading = home?.ctaHeading ?? "Found a pair you love? Chat with us directly.";
  const description = home?.ctaDescription ?? "Have a question about sizing, colorways, in-stock availability, or islandwide delivery? Our team is active and ready to assist you on WhatsApp right away.";
  const buttonText = home?.ctaButtonText ?? "Chat With Us on WhatsApp";
  const badge1 = home?.ctaBadge1 ?? "Fast Response Time";
  const badge2 = home?.ctaBadge2 ?? "Guaranteed Perfect Size Fit";
  const badge3 = home?.ctaBadge3 ?? "Helpline Available";
  const phone = common?.phone ?? "+94 77 123 4567";

  return (
    <section className="py-16 sm:py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-800/90 border border-stone-700/80 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-6">
          <MessageCircle className="w-3.5 h-3.5 fill-current/10" />
          <span data-preview-field-path="home.ctaEyebrow">{eyebrow}</span>
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6"
          data-preview-field-path="home.ctaHeading"
        >
          {heading}
        </h2>

        <p
          className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed"
          data-preview-field-path="home.ctaDescription"
        >
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppButton
            size="lg"
            variant="primary"
            fieldPath="home.ctaButtonText"
            message={home?.ctaButtonMessage ?? "Hi! I have a question about sizing and ordering shoes from Aura Footwear."}
            className="w-full sm:w-auto shadow-lg shadow-emerald-950/50"
          >
            {buttonText}
          </WhatsAppButton>
        </div>

        {/* Small Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span data-preview-field-path="home.ctaBadge1">{badge1}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span data-preview-field-path="home.ctaBadge2">{badge2}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-stone-200" data-preview-field-path="home.ctaBadge3">{badge3}:</span>
            <span data-preview-field-path="common.phone">{phone}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
