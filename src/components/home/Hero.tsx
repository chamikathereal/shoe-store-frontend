import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { getGeneralInquiryUrl } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-stone-100/70 via-stone-50/50 to-white">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-100/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/70 border border-stone-300/60 text-stone-800 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Step Into Something Better</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-950 leading-[1.1] mb-5">
              Find Your <br className="hidden sm:inline" />
              <span className="relative inline-block text-stone-900">
                Perfect Pair.
                <span className="absolute bottom-1.5 left-0 w-full h-2.5 bg-emerald-300/40 -z-10 rounded-sm" />
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-stone-600 mb-8 max-w-lg leading-relaxed">
              Thoughtfully engineered footwear combining modern aesthetics, cloud-like comfort, and premium materials. Browse the collection and order directly on WhatsApp.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-black text-white px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <WhatsAppButton
                size="lg"
                variant="outline"
                message="Hi! I'm interested in finding the right shoes for me from Aura Footwear."
              >
                Chat on WhatsApp
              </WhatsAppButton>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 pt-8 border-t border-stone-200/80 w-full grid grid-cols-3 gap-4">
              <div>
                <div className="font-bold text-lg text-stone-950">100%</div>
                <div className="text-xs text-stone-500 font-medium">Authentic & Tested</div>
              </div>
              <div>
                <div className="font-bold text-lg text-stone-950">&lt; 5 min</div>
                <div className="text-xs text-stone-500 font-medium">WhatsApp Reply</div>
              </div>
              <div>
                <div className="font-bold text-lg text-stone-950">Free</div>
                <div className="text-xs text-stone-500 font-medium">Sizing Assistance</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-xl rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10 border border-stone-200/60 bg-stone-100 group">
              <Image
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
                alt="Aura Footwear Hero - Urban Runner Sneaker"
                fill
                priority
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Glassmorphic Floating Badge 1 */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/85 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-white/60 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-stone-900 leading-tight">Urban Runner v2</div>
                  <div className="text-[10px] text-stone-500">Bestseller In Stock</div>
                </div>
              </div>

              {/* Floating WhatsApp Action Pill */}
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-stone-950/90 hover:bg-emerald-600 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-current/10" />
                <span>Instant Inquiries Available</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
