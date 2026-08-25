import type { Metadata } from "next";
import { products } from "@/lib/products-data";
import { ProductGrid } from "@/components/products/ProductGrid";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";
import { Sparkles, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: `Shop Footwear Collection | ${siteConfig.name}`,
  description: "Browse our complete footwear collection. Premium sneakers, casual trainers, and stylish loafers. Order instantly via WhatsApp.",
};

export default function ShopPage() {
  return (
    <div className="bg-stone-50/40 min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-stone-800 rounded-3xl p-8 sm:p-12 text-white mb-12 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-800 border border-stone-700 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Catalog</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              The Shoe Collection
            </h1>
            
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6">
              Browse our styles below. Click <span className="text-white font-semibold">&ldquo;Order&rdquo;</span> on any shoe to immediately open a pre-filled WhatsApp chat with sizing and availability queries.
            </p>

            <div className="flex items-center gap-4">
              <WhatsAppButton size="sm" variant="primary">
                Custom Inquiry
              </WhatsAppButton>
            </div>
          </div>
        </div>

        {/* Product Grid with Filters */}
        <ProductGrid products={products} showFilters={true} />

        {/* Bottom Help Banner */}
        <div className="mt-16 bg-white border border-stone-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 text-base sm:text-lg">Need custom sizing advice?</h3>
              <p className="text-stone-600 text-xs sm:text-sm">We can guide you with insole measurements and size conversions.</p>
            </div>
          </div>
          
          <WhatsAppButton variant="accent" size="md">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>

      </div>
    </div>
  );
}
