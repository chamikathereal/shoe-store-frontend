import React from "react";
import { Star, CheckCircle } from "lucide-react";
import { testimonials } from "@/lib/products-data";

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-stone-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block">
            Real Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-950">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600">
            Genuine experiences from shoe lovers who ordered through our WhatsApp store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-stone-950 flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div className="text-[11px] text-stone-500">{item.location} • {item.product}</div>
                </div>
                <div className="text-[10px] text-stone-400 font-medium">{item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
