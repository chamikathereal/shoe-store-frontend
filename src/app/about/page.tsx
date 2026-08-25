"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSiteData } from "@/lib/siteDataContext";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { ShieldCheck, HeartHandshake, Sparkles, Footprints, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const siteData = useSiteData();
  const about = siteData.content?.about;
  const enabledPages = siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ?? ["home", "shop", "about_us", "contact"];
  const shopIsEnabled = enabledPages.includes("shop");

  const heroEyebrow = about?.heroEyebrow ?? "More Than Just Shoes";
  const heroTitle = about?.heroTitle ?? "Crafted for the Miles Ahead.";
  const heroSubtitle = about?.heroSubtitle ?? "We believe that high-quality footwear shouldn’t come with an inflated price tag or a frustrating shopping experience.";

  const storyHeading = about?.storyHeading ?? "Our Story";
  const storyParagraph1 = about?.storyParagraph1 ?? "AURA FOOTWEAR began with a simple observation: finding shoes that look elegant, feel feather-light, and last through daily wear shouldn’t feel like a gamble.";
  const storyParagraph2 = about?.storyParagraph2 ?? "Instead of building complex corporate checkout portals with hidden handling fees and robotic responses, we chose a boutique model. You browse our styles, talk directly with us on WhatsApp, and receive honest personal guidance on fit, sizing, and styling.";
  const storyBrowseText = about?.storyBrowseText ?? "Browse the Collection";
  const storyImageUrl = about?.storyImageUrl ?? "";

  const valuesHeading = about?.valuesHeading ?? "Our Guiding Values";
  const valuesSubtitle = about?.valuesSubtitle ?? "The four pillars that guide every pair we curate and every customer we serve.";

  const val1Title = about?.val1Title ?? "Quality First";
  const val1Body = about?.val1Body ?? "Premium materials, reinforced stitching, and rigorous quality inspection on each pair.";

  const val2Title = about?.val2Title ?? "Modern Style";
  const val2Body = about?.val2Body ?? "Timeless minimal designs that transition effortlessly between work and casual weekends.";

  const val3Title = about?.val3Title ?? "Personal Touch";
  const val3Body = about?.val3Body ?? "Real one-on-one WhatsApp communication for sizing recommendations and support.";

  const val4Title = about?.val4Title ?? "All-Day Comfort";
  const val4Body = about?.val4Body ?? "Ergonomic arches, shock-absorbing outsoles, and breathable soft linings.";

  const bottomCtaHeading = about?.bottomCtaHeading ?? "Have a question about our shoes?";
  const bottomCtaDescription = about?.bottomCtaDescription ?? "Reach out to our team directly on WhatsApp. We are always happy to help you find your ideal pair.";
  const bottomCtaButtonText = about?.bottomCtaButtonText ?? "Chat with Our Team";

  return (
    <div data-preview-page-key="about_us" className="min-h-screen bg-stone-50/30 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <Footprints className="w-3.5 h-3.5 text-emerald-600" />
            <span data-preview-field-path="about.heroEyebrow">{heroEyebrow}</span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight"
            data-preview-field-path="about.heroTitle"
          >
            {heroTitle}
          </h1>
          <p
            className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed"
            data-preview-field-path="about.heroSubtitle"
          >
            {heroSubtitle}
          </p>
        </div>

        {/* Story Section with visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-stone-200/80 bg-stone-100"
            data-preview-field-path="about.storyImageUrl"
          >
            {storyImageUrl ? (
              <Image
                src={storyImageUrl}
                alt={storyHeading}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm">
                About Story Photo
              </div>
            )}
          </div>

          <div className="space-y-5 text-stone-700 text-sm sm:text-base leading-relaxed">
            <h2
              className="text-2xl sm:text-3xl font-bold text-stone-950"
              data-preview-field-path="about.storyHeading"
            >
              {storyHeading}
            </h2>
            <p data-preview-field-path="about.storyParagraph1">
              {storyParagraph1}
            </p>
            <p data-preview-field-path="about.storyParagraph2">
              {storyParagraph2}
            </p>
            {shopIsEnabled ? (
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-semibold text-stone-900 hover:text-emerald-700 transition-colors"
                  data-target-page="shop"
                >
                  <span data-preview-field-path="about.storyBrowseText">{storyBrowseText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {/* Values Grid */}
        <div className="bg-white border border-stone-200/80 rounded-3xl p-8 sm:p-12 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3
              className="text-2xl sm:text-3xl font-extrabold text-stone-950"
              data-preview-field-path="about.valuesHeading"
            >
              {valuesHeading}
            </h3>
            <p
              className="text-stone-600 text-sm mt-2"
              data-preview-field-path="about.valuesSubtitle"
            >
              {valuesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1" data-preview-field-path="about.val1Title">
                {val1Title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed" data-preview-field-path="about.val1Body">
                {val1Body}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1" data-preview-field-path="about.val2Title">
                {val2Title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed" data-preview-field-path="about.val2Body">
                {val2Body}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1" data-preview-field-path="about.val3Title">
                {val3Title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed" data-preview-field-path="about.val3Body">
                {val3Body}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <Footprints className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1" data-preview-field-path="about.val4Title">
                {val4Title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed" data-preview-field-path="about.val4Body">
                {val4Body}
              </p>
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <div className="bg-stone-950 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <h3
            className="text-2xl sm:text-3xl font-extrabold mb-3"
            data-preview-field-path="about.bottomCtaHeading"
          >
            {bottomCtaHeading}
          </h3>
          <p
            className="text-stone-300 text-sm sm:text-base max-w-md mx-auto mb-8"
            data-preview-field-path="about.bottomCtaDescription"
          >
            {bottomCtaDescription}
          </p>
          <WhatsAppButton
            size="lg"
            variant="primary"
            fieldPath="about.bottomCtaButtonText"
            message={about?.bottomCtaMessage ?? "Hi! I have a question about Aura Footwear shoes."}
          >
            {bottomCtaButtonText}
          </WhatsAppButton>
        </div>

      </div>
    </div>
  );
}
