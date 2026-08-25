"use client";

import React from "react";
import { ShieldCheck, Sparkles, MessageCircle, Truck } from "lucide-react";
import { useSiteData } from "@/lib/siteDataContext";

export function WhyChooseUs() {
  const siteData = useSiteData();
  const home = siteData.content?.home;
  const values = Array.isArray(home?.values) ? home.values : [];

  const eyebrow = home?.whyChooseUsEyebrow ?? "Why Choose Us";
  const heading = home?.whyChooseUsHeading ?? "Crafted for Comfort, Built for Trust";
  const description = home?.whyChooseUsDescription ?? "We simplify footwear shopping by providing honest craftsmanship and direct WhatsApp communication.";

  const iconList = [
    <ShieldCheck key="1" className="w-6 h-6 text-stone-900" />,
    <Sparkles key="2" className="w-6 h-6 text-stone-900" />,
    <MessageCircle key="3" className="w-6 h-6 text-emerald-600" />,
    <Truck key="4" className="w-6 h-6 text-stone-900" />,
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block"
            data-preview-field-path="home.whyChooseUsEyebrow"
          >
            {eyebrow}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-950"
            data-preview-field-path="home.whyChooseUsHeading"
          >
            {heading}
          </h2>
          <p
            className="mt-3 text-sm sm:text-base text-stone-600"
            data-preview-field-path="home.whyChooseUsDescription"
          >
            {description}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 min-h-24"
          data-preview-list-path="home.values"
        >
          {values.map((item, index) => (
            <div
              key={item.id ?? `value-${index}`}
              className="bg-stone-50/70 hover:bg-stone-50 border border-stone-200/80 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:shadow-md hover:border-stone-300 flex flex-col items-start"
              data-preview-item-path={`home.values[${index}]`}
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center justify-center mb-5">
                {iconList[index % iconList.length]}
              </div>
              <h3
                className="font-bold text-lg text-stone-950 mb-2"
                data-preview-field-path={`home.values[${index}].title`}
              >
                {item.title ?? ""}
              </h3>
              <p
                className="text-stone-600 text-xs sm:text-sm leading-relaxed"
                data-preview-field-path={`home.values[${index}].description`}
              >
                {item.description ?? ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
