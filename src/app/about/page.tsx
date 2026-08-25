import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { ShieldCheck, HeartHandshake, Sparkles, Footprints, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: "Learn more about Aura Footwear — our dedication to comfortable craftsmanship, honest pricing, and direct customer care.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-stone-50/30 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <Footprints className="w-3.5 h-3.5 text-emerald-600" />
            <span>More Than Just Shoes</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            Crafted for the Miles Ahead.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            We believe that high-quality footwear shouldn’t come with an inflated price tag or a frustrating shopping experience.
          </p>
        </div>

        {/* Story Section with visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-stone-200/80 bg-stone-100">
            <Image
              src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1000&auto=format&fit=crop"
              alt="Handcrafted Shoe Quality"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-stone-700 text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-950">
              Our Story
            </h2>
            <p>
              {siteConfig.name} began with a simple observation: finding shoes that look elegant, feel feather-light, and last through daily wear shouldn’t feel like a gamble.
            </p>
            <p>
              Instead of building complex corporate checkout portals with hidden handling fees and robotic responses, we chose a boutique model. You browse our styles, talk directly with us on WhatsApp, and receive honest personal guidance on fit, sizing, and styling.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-semibold text-stone-900 hover:text-emerald-700 transition-colors"
              >
                <span>Browse the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="bg-white border border-stone-200/80 rounded-3xl p-8 sm:p-12 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-950">
              Our Guiding Values
            </h3>
            <p className="text-stone-600 text-sm mt-2">
              The four pillars that guide every pair we curate and every customer we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1">Quality First</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Premium materials, reinforced stitching, and rigorous quality inspection on each pair.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1">Modern Style</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Timeless minimal designs that transition effortlessly between work and casual weekends.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1">Personal Touch</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Real one-on-one WhatsApp communication for sizing recommendations and support.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-100 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4 text-emerald-600">
                <Footprints className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-stone-950 text-base mb-1">All-Day Comfort</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Ergonomic arches, shock-absorbing outsoles, and breathable soft linings.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <div className="bg-stone-950 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Have a question about our shoes?
          </h3>
          <p className="text-stone-300 text-sm sm:text-base max-w-md mx-auto mb-8">
            Reach out to our team directly on WhatsApp. We are always happy to help you find your ideal pair.
          </p>
          <WhatsAppButton size="lg" variant="primary">
            Chat with Our Team
          </WhatsAppButton>
        </div>

      </div>
    </div>
  );
}
