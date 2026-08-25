export const siteConfig = {
  name: "AURA FOOTWEAR",
  tagline: "Step Into Something Better",
  description: "Discover stylish, comfortable footwear and order directly through WhatsApp with personalized customer care.",
  whatsappNumber: "+94771234567",
  whatsappNumberClean: "94771234567", // numeric only for wa.me links
  phone: "+94 77 123 4567",
  email: "hello@aurafootwear.com",
  location: "Colombo, Sri Lanka",
  openingHours: "Mon - Sat: 9:00 AM - 8:00 PM (Sun: 10:00 AM - 5:00 PM)",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export function getWhatsAppUrl(message: string, number?: string) {
  const targetNumber = number || siteConfig.whatsappNumberClean;
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}

export function getProductInquiryUrl(productName: string, price?: string) {
  const message = price 
    ? `Hi! I'm interested in the ${productName} (${price}). Can you provide more details on sizing and availability?`
    : `Hi! I'm interested in the ${productName}. Can you provide more details?`;
  return getWhatsAppUrl(message);
}

export function getGeneralInquiryUrl() {
  return getWhatsAppUrl("Hi! I have a question about sizing, availability, or delivery from Aura Footwear.");
}

export function getContactFormWhatsAppUrl(name: string, phoneOrEmail: string, userMessage: string) {
  const text = `Hi Aura Footwear! My name is ${name} (${phoneOrEmail}). ${userMessage}`;
  return getWhatsAppUrl(text);
}
