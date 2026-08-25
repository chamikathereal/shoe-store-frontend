'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import initialSiteData from '@/data/site-data.json';

export const PREVIEW_DATA_MESSAGE = 'MARKETPLACE_PREVIEW_SITE_DATA';
export const PREVIEW_READY_MESSAGE = 'MARKETPLACE_PREVIEW_READY';
export const PREVIEW_FOCUS_MESSAGE = 'MARKETPLACE_PREVIEW_FOCUS_PAGE';
const PREVIEW_FIELD_ATTRIBUTE = 'data-preview-field-path';

type GenericRecord = Record<string, unknown>;

export interface ProductItem {
  id?: string | null;
  name?: string | null;
  category?: string | null;
  price?: string | null;
  originalPrice?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  badge?: string | null;
  rating?: string | null;
  reviewsCount?: string | null;
  sizes?: string | null;
  orderButtonText?: string | null;
  [key: string]: unknown;
}

export interface ValueItem {
  id?: string | null;
  title?: string | null;
  description?: string | null;
  [key: string]: unknown;
}

export interface TestimonialItem {
  id?: string | null;
  name?: string | null;
  location?: string | null;
  role?: string | null;
  product?: string | null;
  date?: string | null;
  comment?: string | null;
  [key: string]: unknown;
}

export interface SiteData {
  project?: {
    id?: string | null;
    title?: string | null;
    status?: string | null;
  } | null;
  merchant?: GenericRecord | null;
  template?: {
    structure?: {
      pages?: string[] | null;
      theme?: {
        primaryColor?: string | null;
        secondaryColor?: string | null;
        accentColor?: string | null;
        backgroundColor?: string | null;
        textColor?: string | null;
        headingFont?: string | null;
        bodyFont?: string | null;
        baseSize?: string | null;
        heroMinHeight?: string | null;
        sectionPadding?: string | null;
      } | null;
    } | null;
  } | null;
  requirements?: { requiredPages?: string[] | null } | null;
  content?: {
    common?: {
      websiteTitle?: string | null;
      tagline?: string | null;
      shortDescription?: string | null;
      logoUrl?: string | null;
      whatsappNumber?: string | null;
      phone?: string | null;
      email?: string | null;
      location?: string | null;
      openingHours?: string | null;
      navLabels?: {
        home?: string | null;
        shop?: string | null;
        about_us?: string | null;
        contact?: string | null;
        [key: string]: string | null | undefined;
      } | null;
      headerCtaText?: string | null;
      headerCtaMessage?: string | null;
      footerNavHeading?: string | null;
      footerCollectionsHeading?: string | null;
      footerContactHeading?: string | null;
      footerCopyright?: string | null;
      footerBadge1?: string | null;
      footerBadge2?: string | null;
      [key: string]: unknown;
    } | null;
    home?: {
      heroEyebrow?: string | null;
      heroTitle?: string | null;
      heroSubtitle?: string | null;
      heroPrimaryCtaText?: string | null;
      heroSecondaryCtaText?: string | null;
      heroSecondaryCtaMessage?: string | null;
      heroBannerImageUrl?: string | null;
      heroStat1Number?: string | null;
      heroStat1Label?: string | null;
      heroStat2Number?: string | null;
      heroStat2Label?: string | null;
      heroStat3Number?: string | null;
      heroStat3Label?: string | null;
      heroBadgeTitle?: string | null;
      heroBadgeSubtitle?: string | null;
      heroFloatingPillText?: string | null;
      featuredEyebrow?: string | null;
      featuredHeading?: string | null;
      featuredDescription?: string | null;
      featuredViewAllText?: string | null;
      whyChooseUsEyebrow?: string | null;
      whyChooseUsHeading?: string | null;
      whyChooseUsDescription?: string | null;
      values?: ValueItem[] | null;
      ctaEyebrow?: string | null;
      ctaHeading?: string | null;
      ctaDescription?: string | null;
      ctaButtonText?: string | null;
      ctaButtonMessage?: string | null;
      ctaBadge1?: string | null;
      ctaBadge2?: string | null;
      ctaBadge3?: string | null;
      testimonialsEyebrow?: string | null;
      testimonialsHeading?: string | null;
      testimonialsDescription?: string | null;
      testimonials?: TestimonialItem[] | null;
      [key: string]: unknown;
    } | null;
    shop?: {
      bannerEyebrow?: string | null;
      bannerHeading?: string | null;
      bannerDescription?: string | null;
      bannerCtaText?: string | null;
      searchPlaceholder?: string | null;
      filterResetText?: string | null;
      noResultsTitle?: string | null;
      noResultsDescription?: string | null;
      bottomBannerTitle?: string | null;
      bottomBannerDescription?: string | null;
      bottomBannerCtaText?: string | null;
      [key: string]: unknown;
    } | null;
    products?: ProductItem[] | null;
    about?: {
      heroEyebrow?: string | null;
      heroTitle?: string | null;
      heroSubtitle?: string | null;
      storyHeading?: string | null;
      storyParagraph1?: string | null;
      storyParagraph2?: string | null;
      storyBrowseText?: string | null;
      storyImageUrl?: string | null;
      valuesHeading?: string | null;
      valuesSubtitle?: string | null;
      val1Title?: string | null;
      val1Body?: string | null;
      val2Title?: string | null;
      val2Body?: string | null;
      val3Title?: string | null;
      val3Body?: string | null;
      val4Title?: string | null;
      val4Body?: string | null;
      bottomCtaHeading?: string | null;
      bottomCtaDescription?: string | null;
      bottomCtaButtonText?: string | null;
      bottomCtaMessage?: string | null;
      [key: string]: unknown;
    } | null;
    contact?: {
      heroEyebrow?: string | null;
      heroHeading?: string | null;
      heroDescription?: string | null;
      whatsappCardBadge?: string | null;
      whatsappCardTitle?: string | null;
      whatsappCardDescription?: string | null;
      whatsappCardButtonText?: string | null;
      whatsappCardMessage?: string | null;
      shopInfoTitle?: string | null;
      phoneLabel?: string | null;
      phone?: string | null;
      emailLabel?: string | null;
      email?: string | null;
      locationLabel?: string | null;
      location?: string | null;
      openingHoursLabel?: string | null;
      openingHours?: string | null;
      formHeading?: string | null;
      formDescription?: string | null;
      formNameLabel?: string | null;
      formNamePlaceholder?: string | null;
      formContactLabel?: string | null;
      formContactPlaceholder?: string | null;
      formShoeLabel?: string | null;
      formShoePlaceholder?: string | null;
      formMessageLabel?: string | null;
      formMessagePlaceholder?: string | null;
      formSubmitButtonText?: string | null;
      [key: string]: unknown;
    } | null;
    [key: string]: unknown;
  } | null;
  [key: string]: unknown;
}

const SiteDataContext = createContext<SiteData>(initialSiteData as unknown as SiteData);

export function useSiteData(): SiteData {
  return useContext(SiteDataContext);
}

function isRecord(value: unknown): value is GenericRecord {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mergeSiteData(current: unknown, incoming: unknown): unknown {
  if (Array.isArray(incoming)) return structuredClone(incoming);
  if (!isRecord(incoming)) return incoming;

  const base = isRecord(current) ? current : {};
  return Object.fromEntries(
    new Set([...Object.keys(base), ...Object.keys(incoming)])
      .values()
      .map((key) => [
        key,
        key in incoming
          ? mergeSiteData(base[key], incoming[key])
          : structuredClone(base[key]),
      ]),
  );
}

function allowedParentOrigin() {
  try {
    return document.referrer ? new URL(document.referrer).origin : null;
  } catch {
    return null;
  }
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [siteData, setSiteData] = useState<SiteData>(
    initialSiteData as unknown as SiteData,
  );

  useEffect(() => {
    const parentOrigin = allowedParentOrigin();
    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      if (parentOrigin && event.origin !== parentOrigin) return;
      if (!isRecord(event.data)) return;

      if (event.data.type === PREVIEW_DATA_MESSAGE && isRecord(event.data.siteData)) {
        setSiteData((current) =>
          mergeSiteData(current, event.data.siteData) as SiteData,
        );
      }

      if (event.data.type === PREVIEW_FOCUS_MESSAGE) {
        const fieldPath =
          typeof event.data.fieldPath === 'string' ? event.data.fieldPath : '';
        if (!fieldPath) return;
        requestAnimationFrame(() => {
          const target = document.querySelector<HTMLElement>(
            `[${PREVIEW_FIELD_ATTRIBUTE}="${CSS.escape(fieldPath)}"]`,
          );
          target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }
    };

    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: PREVIEW_READY_MESSAGE }, parentOrigin ?? '*');
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <SiteDataContext.Provider value={siteData}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function getWhatsAppUrlFromNumber(rawNumber?: string | null, message?: string | null) {
  const cleanNumber = String(rawNumber ?? '+94771234567').replace(/[^0-9]/g, '');
  const text = message || "Hi! I'm interested in shoes from Aura Footwear.";
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}
