import React from "react";
import { ShieldCheck, Sparkles, MessageCircle, Truck } from "lucide-react";
import { brandValues } from "@/lib/products-data";

export function WhyChooseUs() {
  const iconMap: Record<string, React.ReactNode> = {
    quality: <ShieldCheck className="w-6 h-6 text-stone-900" />,
    comfort: <Sparkles className="w-6 h-6 text-stone-900" />,
    "easy-ordering": <MessageCircle className="w-6 h-6 text-emerald-600" />,
    "fast-delivery": <Truck className="w-6 h-6 text-stone-900" />,
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-950">
            Crafted for Comfort, Built for Trust
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600">
            We simplify footwear shopping by providing honest craftsmanship and direct WhatsApp communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brandValues.map((item) => (
            <div
              key={item.id}
              className="bg-stone-50/70 hover:bg-stone-50 border border-stone-200/80 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:shadow-md hover:border-stone-300 flex flex-col items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center justify-center mb-5">
                {iconMap[item.id] || <ShieldCheck className="w-6 h-6 text-stone-900" />}
              </div>
              <h3 className="font-bold text-lg text-stone-950 mb-2">
                {item.title}
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
