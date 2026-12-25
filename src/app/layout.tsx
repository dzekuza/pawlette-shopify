import { serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Script from "next/script";
import { getLocale, getTranslations } from "next-intl/server";
import { DM_Sans, Caveat } from 'next/font/google';
import { MetaPixel } from "@/components/shared/MetaPixel";
import { ShopifyAnalytics } from "@/components/shared/ShopifyAnalytics";
import { GoogleAnalytics, GaPageViewTracker, GaClickTracker } from "@/components/shared/GoogleAnalytics";
import { CookieConsentBanner } from "@/components/shared/CookieConsentBanner";
import { ScratchGiftWidget } from "@/components/shared/ScratchGiftWidget";
import { CartDrawer } from "@/components/shared/CartDrawer";
import { GA_ALLOWED_HOSTNAMES, GA_DEFAULT_CHECKOUT_DOMAIN } from "@/lib/ga-config";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'PawsCharm — Rankų darbo šunų antkakliai su vardu',
    template: '%s | PawsCharm',
  },
  description: 'Personalizuoti šunų antkakliai su vardu — vandeniui atsparūs, su per kelias sekundes keičiamais pakabukais. Pagaminta Vilniuje, Lietuvoje.',
  metadataBase: new URL('https://pawscharm.com'),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  // Google Search Console HTML-tag verification. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  // in the environment (Vercel → Project → Settings → Environment Variables) with the
  // content value from Search Console → Settings → Ownership verification → HTML tag.
  // Omitted entirely (not rendered) when unset, so this is safe to deploy before it's set.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    // Meta domain verification (Business Settings → Brand safety → Domains). A public tag, not a secret.
    other: { 'facebook-domain-verification': '1m2freyf4eug3xyczono05cfb7ye5x' },
  },
  icons: {
    icon: '/pawcharmsfav.jpg',
    apple: '/pawcharmsfav.jpg',
  },
  openGraph: {
    images: [{ url: '/og-image.jpg', width: 1920, height: 1080 }],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'PawsCharm',
  alternateName: 'PawsCharm',
  url: 'https://pawscharm.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://pawscharm.com/pawcharms.svg',
    width: 200,
    height: 60,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@pawscharm.com',
    contactType: 'customer service',
    areaServed: ['LT', 'EU'],
    availableLanguage: ['Lithuanian', 'English'],
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Vilnius',
    addressCountry: 'LT',
  },
  foundingLocation: {
    '@type': 'Place',
    name: 'Vilnius, Lithuania',
  },
  description: 'Rankų darbo, vandeniui atsparūs BioThane šunų antkakliai su vardu ir per kelias sekundes keičiamais pakabukais. Pagaminta Vilniuje, Lietuvoje.',
  sameAs: [
    'https://www.instagram.com/pawscharm.com',
  ],
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-T6B2FJ5F';
// GA4 measurement ID lives in config, not source. Set NEXT_PUBLIC_GA_MEASUREMENT_ID
// in the environment (Vercel → Project → Settings → Environment Variables). If it's
// unset, the GA4 tags below simply don't render — no analytics rather than analytics
// silently sent to the wrong property.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// Checkout runs on a separate domain (see ShopifyAnalytics.tsx) — without cross-domain
// linking, GA4 starts a brand-new, unattributed session there on every order.
const CHECKOUT_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN || GA_DEFAULT_CHECKOUT_DOMAIN;
// Only the production site may send to GA4/GTM: dev builds, localhost, LAN and preview hosts are
// switched off in the browser (GA's official `ga-disable-<ID>` flag + a GTM loader guard).
const IS_PRODUCTION_BUILD = process.env.NODE_ENV === 'production';
const ANALYTICS_HOSTS_JSON = JSON.stringify(GA_ALLOWED_HOSTNAMES);

// `inLanguage` must reflect the actually-rendered locale (also used for the
// `<html lang={locale}>` attribute below) — otherwise this schema is emitted
// identically on `/en` pages, contradicting the page's own declared language.
function buildWebsiteSchema(locale: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PawsCharm',
    url: 'https://pawscharm.com',
    description,
    inLanguage: locale,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://pawscharm.com/products?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const t = await getTranslations('seo.websiteSchema');
  const websiteSchema = buildWebsiteSchema(locale, t('description'));

  return (
    <html lang={locale} className={`${dmSans.variable} ${caveat.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/LuckiestGuy-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
        />
        {/*
          Consent Mode v2 defaults — must be pushed to dataLayer before GA4/GTM
          boot below. Granted everywhere by default; denied-until-accept is scoped
          via `region` to the EEA + UK + Switzerland, where opt-in consent is legally
          required. GoogleAnalytics calls gtag('consent','update', ...) on accept.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'granted',
                analytics_storage: 'granted',
                ad_user_data: 'granted',
                ad_personalization: 'granted',
              });
              gtag('consent', 'default', {
                ad_storage: 'denied',
                analytics_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500,
                region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']
              });
            `,
          }}
        />
        {/*
          GA4 (gtag.js) — loaded directly in code. This is the single source of
          truth for GA4. Do NOT also add a GA4 configuration tag for this same
          measurement ID inside the GTM container below, or every pageview and
          event gets counted twice. Reuses the dataLayer/gtag defined above, so
          it inherits the Consent Mode v2 defaults and stays gated the same way.
          Also powers trackGaEvent() in GoogleAnalytics.tsx via window.gtag.
        */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  if (!${IS_PRODUCTION_BUILD} || ${ANALYTICS_HOSTS_JSON}.indexOf(location.hostname) === -1) {
                    window['ga-disable-${GA_MEASUREMENT_ID}'] = true;
                  }
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    linker: { domains: ['${CHECKOUT_DOMAIN}'], accept_incoming: true },
                  });
                `,
              }}
            />
          </>
        )}
        {/*
          Google Tag Manager — reuses the same dataLayer, so it inherits the
          Consent Mode v2 defaults set above and stays gated the same way.
          Keep GTM for non-GA4 tags only (GA4 is owned by the gtag block above).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (${IS_PRODUCTION_BUILD} && ${ANALYTICS_HOSTS_JSON}.indexOf(location.hostname) !== -1) (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
        {process.env.NODE_ENV === "development" && (
          <>
            <Script
              src="//unpkg.com/react-grab/dist/index.global.js"
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
            <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="afterInteractive" />
          </>
        )}
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            className="hidden"
          />
        </noscript>
        <MetaPixel />
        <GoogleAnalytics />
        <GaPageViewTracker />
        <GaClickTracker />
        <ShopifyAnalytics />
        {children}
        <CookieConsentBanner />
        <ScratchGiftWidget />
        <CartDrawer />
        {/*
          Orby AI Chat Widget — vanilla-JS bundle that mounts itself into the div below and
          reads its endpoints from the data-* attributes. Keep the id and every attribute
          exactly as written, keep the <script> after the div, and keep this markup inline
          in the layout (not in a re-rendering component). Endpoints are Shopify app-proxy
          routes. They point at checkout.pawscharm.com (the store's primary domain), NOT
          pawcharms-2.myshopify.com: the myshopify host 301-redirects there, and that redirect
          hop carries no CORS header, so browsers block the request. This site's origin (and
          any preview/branch domains) must be allowlisted in the Orby app admin under
          Settings > Headless storefront, or the cross-origin requests fail on CORS.
        */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="https://ai-chat-widget-vert.vercel.app/widget/ai-chat-widget.css" />
        <div
          id="ai-chat-widget-root"
          data-chat-endpoint="https://checkout.pawscharm.com/apps/chat-widget/chat"
          data-settings-endpoint="https://checkout.pawscharm.com/apps/chat-widget/settings"
          data-messages-endpoint="https://checkout.pawscharm.com/apps/chat-widget/messages"
          data-history-endpoint="https://checkout.pawscharm.com/apps/chat-widget/history"
          data-upload-endpoint="https://checkout.pawscharm.com/apps/chat-widget/upload"
        />
        <script src="https://ai-chat-widget-vert.vercel.app/widget/ai-chat-widget.js" defer />
      </body>
    </html>
  );
}
