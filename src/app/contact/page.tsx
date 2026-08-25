"use client";

import React from "react";
import { useSiteData, getWhatsAppUrlFromNumber } from "@/lib/siteDataContext";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const siteData = useSiteData();
  const contact = siteData.content?.contact;
  const common = siteData.content?.common;

  const whatsappNumber = common?.whatsappNumber ?? "+94 77 123 4567";
  const heroEyebrow = contact?.heroEyebrow ?? "Get In Touch";
  const heroHeading = contact?.heroHeading ?? "We're Here to Help";
  const heroDescription = contact?.heroDescription ?? "Have questions on sizing, order tracking, or in-store stock? Chat with us instantly on WhatsApp or send a message below.";

  const whatsappCardBadge = contact?.whatsappCardBadge ?? "Fastest Response Channel";
  const whatsappCardTitle = contact?.whatsappCardTitle ?? "WhatsApp Support";
  const whatsappCardDescription = contact?.whatsappCardDescription ?? "Skip the emails and wait times. Chat live with a footwear specialist who can share real-time stock photos, recommend sizing, and confirm your order in minutes.";
  const whatsappCardButtonText = contact?.whatsappCardButtonText ?? "Message Us on WhatsApp";

  const shopInfoTitle = contact?.shopInfoTitle ?? "Shop Information";
  const phoneLabel = contact?.phoneLabel ?? "Phone Support";
  const phone = contact?.phone ?? common?.phone ?? "+94 77 123 4567";
  const emailLabel = contact?.emailLabel ?? "Email";
  const email = contact?.email ?? common?.email ?? "hello@aurafootwear.com";
  const locationLabel = contact?.locationLabel ?? "Location";
  const location = contact?.location ?? common?.location ?? "Colombo, Sri Lanka";
  const openingHoursLabel = contact?.openingHoursLabel ?? "Opening Hours";
  const openingHours = contact?.openingHours ?? common?.openingHours ?? "Mon - Sat: 9:00 AM - 8:00 PM (Sun: 10:00 AM - 5:00 PM)";

  return (
    <div data-preview-page-key="contact" className="min-h-screen bg-stone-50/40 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block"
            data-preview-field-path="contact.heroEyebrow"
          >
            {heroEyebrow}
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold text-stone-950 tracking-tight"
            data-preview-field-path="contact.heroHeading"
          >
            {heroHeading}
          </h1>
          <p
            className="mt-3 text-sm sm:text-base text-stone-600"
            data-preview-field-path="contact.heroDescription"
          >
            {heroDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp Highlight */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Direct WhatsApp Action Card */}
            <div className="bg-stone-950 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs font-semibold uppercase mb-4">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span data-preview-field-path="contact.whatsappCardBadge">{whatsappCardBadge}</span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-extrabold mb-3"
                  data-preview-field-path="contact.whatsappCardTitle"
                >
                  {whatsappCardTitle}
                </h2>
                <p
                  className="text-stone-300 text-sm leading-relaxed mb-6"
                  data-preview-field-path="contact.whatsappCardDescription"
                >
                  {whatsappCardDescription}
                </p>

                <div className="space-y-3">
                  <WhatsAppButton
                    size="lg"
                    variant="primary"
                    fieldPath="contact.whatsappCardButtonText"
                    message={contact?.whatsappCardMessage ?? "Hi Aura Footwear! I have a general inquiry."}
                    className="w-full justify-center"
                  >
                    {whatsappCardButtonText} ({phone})
                  </WhatsAppButton>
                </div>
              </div>
            </div>

            {/* Other Contact Channels */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
              <h3
                className="font-bold text-lg text-stone-950"
                data-preview-field-path="contact.shopInfoTitle"
              >
                {shopInfoTitle}
              </h3>
              
              <div className="space-y-4 text-sm text-stone-600">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider" data-preview-field-path="contact.phoneLabel">
                      {phoneLabel}
                    </div>
                    <div className="text-stone-700 font-medium" data-preview-field-path="contact.phone">
                      {phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider" data-preview-field-path="contact.emailLabel">
                      {emailLabel}
                    </div>
                    <div className="text-stone-700 font-medium" data-preview-field-path="contact.email">
                      {email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider" data-preview-field-path="contact.locationLabel">
                      {locationLabel}
                    </div>
                    <div className="text-stone-700 font-medium" data-preview-field-path="contact.location">
                      {location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider" data-preview-field-path="contact.openingHoursLabel">
                      {openingHoursLabel}
                    </div>
                    <div className="text-stone-700 font-medium" data-preview-field-path="contact.openingHours">
                      {openingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
}
