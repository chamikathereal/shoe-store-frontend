"use client";

import React, { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { getContactFormWhatsAppUrl } from "@/lib/site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [shoeInterest, setShoeInterest] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const fullMessage = shoeInterest 
      ? `Interested in ${shoeInterest}. Message: ${message}`
      : message;

    const url = getContactFormWhatsAppUrl(
      name,
      contactInfo || "Direct Web Inquiry",
      fullMessage
    );
    window.open(url, "_blank");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4"
    >
      <div>
        <h3 className="text-xl font-bold text-stone-950">Send Us a Quick Message</h3>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Submitting will launch a pre-formatted message in WhatsApp for immediate response.
        </p>
      </div>

      <div className="space-y-3 pt-2">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
            Your Name *
          </label>
          <input
            id="name"
            type="text"
            required
            placeholder="e.g. Sarah Jenkins"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 focus:bg-white focus:border-stone-400 focus:outline-none transition-all placeholder:text-stone-400"
          />
        </div>

        <div>
          <label htmlFor="contactInfo" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
            Phone Number / Email
          </label>
          <input
            id="contactInfo"
            type="text"
            placeholder="e.g. +94 77 123 4567 or email@domain.com"
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 focus:bg-white focus:border-stone-400 focus:outline-none transition-all placeholder:text-stone-400"
          />
        </div>

        <div>
          <label htmlFor="shoeInterest" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
            Shoe Model of Interest (Optional)
          </label>
          <input
            id="shoeInterest"
            type="text"
            placeholder="e.g. Urban Runner, Size 42"
            value={shoeInterest}
            onChange={(e) => setShoeInterest(e.target.value)}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 focus:bg-white focus:border-stone-400 focus:outline-none transition-all placeholder:text-stone-400"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
            Message / Inquiry *
          </label>
          <textarea
            id="message"
            required
            rows={4}
            placeholder="Ask about size availability, delivery timeline, or custom requests..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 focus:bg-white focus:border-stone-400 focus:outline-none transition-all placeholder:text-stone-400 resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-6 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 fill-current/10" />
        <span>Send via WhatsApp</span>
      </button>
    </form>
  );
}
