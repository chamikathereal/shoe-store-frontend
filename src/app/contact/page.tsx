import type { Metadata } from "next";
import { siteConfig, getGeneralInquiryUrl } from "@/lib/site-config";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MessageCircle, Phone, Mail, MapPin, Clock, HelpCircle, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.name}`,
  description: "Reach out to Aura Footwear on WhatsApp, phone, or email. We are happy to help with sizing, orders, and delivery questions.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-stone-50/40 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2 block">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-950 tracking-tight">
            We&apos;re Here to Help
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600">
            Have questions on sizing, order tracking, or in-store stock? Chat with us instantly on WhatsApp or send a message below.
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
                  <span>Fastest Response Channel</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                  WhatsApp Support
                </h2>
                <p className="text-stone-300 text-sm leading-relaxed mb-6">
                  Skip the emails and wait times. Chat live with a footwear specialist who can share real-time stock photos, recommend sizing, and confirm your order in minutes.
                </p>

                <div className="space-y-3">
                  <WhatsAppButton
                    size="lg"
                    variant="primary"
                    message="Hi Aura Footwear! I have a general inquiry."
                    className="w-full justify-center"
                  >
                    Message Us on WhatsApp ({siteConfig.phone})
                  </WhatsAppButton>
                </div>
              </div>
            </div>

            {/* Other Contact Channels */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
              <h3 className="font-bold text-lg text-stone-950">Shop Information</h3>
              
              <div className="space-y-4 text-sm text-stone-600">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider">Phone Support</div>
                    <div className="text-stone-700 font-medium">{siteConfig.phone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider">Email</div>
                    <div className="text-stone-700 font-medium">{siteConfig.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider">Location</div>
                    <div className="text-stone-700 font-medium">{siteConfig.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900 text-xs uppercase tracking-wider">Opening Hours</div>
                    <div className="text-stone-700 font-medium">{siteConfig.openingHours}</div>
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
