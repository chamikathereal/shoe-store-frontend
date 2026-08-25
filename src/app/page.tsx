"use client";

import React from "react";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";

export default function HomePage() {
  return (
    <div data-preview-page-key="home">
      <Hero />
      <FeaturedProducts />
      <WhyChooseUs />
      <WhatsAppCTA />
      <Testimonials />
    </div>
  );
}
