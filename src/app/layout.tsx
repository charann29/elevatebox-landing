import type { Metadata } from "next";
import { ChristmasTheme } from "@/components/christmas-theme";
import { FloatingActions } from "@/components/site";
import { OG_IMG } from "@/lib/content";
import { lexend } from "@/lib/lexend";
import "./globals.css";

// Lexend everywhere (self-hosted by next/font), set up in src/lib/lexend.ts.

const PIXEL_ID = "1656684676111797";
const META_PIXEL = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];var go=function(){t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)};b.readyState==='complete'?go():f.addEventListener('load',go)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`;

// GA4 property "elevatebox.in" (account ElevateBox 416712657).
const GA_ID = "G-0KG9LDXXC4";
const GA4 = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');(function(){var go=function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s)};document.readyState==='complete'?go():addEventListener('load',go)})();`;

const DESC =
  "ElevateBox designs and builds mobile and web products end to end — discovery, design, engineering, launch, and the maintenance afterwards. Hyderabad-based, delivering across India, the UAE, UK, Europe, and the US.";

export const metadata: Metadata = {
  metadataBase: new URL("https://elevatebox.in"),
  title: {
    default: "ElevateBox — App & AI Development Company in India",
    template: "%s | ElevateBox",
  },
  description: DESC,
  openGraph: {
    title: "ElevateBox — App & AI Development Company in India",
    description: DESC,
    url: "https://elevatebox.in",
    siteName: "ElevateBox",
    type: "website",
    images: [{ url: OG_IMG, width: 1200, height: 630, alt: "ElevateBox" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ElevateBox — App & AI Development Company in India",
    description: DESC,
    images: [OG_IMG],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} h-full antialiased`} suppressHydrationWarning /* data-ab set by the /book A/B script */>
      <head>
        {/* Shimmer: each <img> shows a moving placeholder until it loads (see globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: `["load","error"].forEach(function(t){document.addEventListener(t,function(e){if(e.target.tagName==="IMG")e.target.setAttribute("data-loaded","")},true)})` }} />
        {/* Meta Pixel (dataset "ElevateBox"). Purchases come server-side from the Razorpay webhook. */}
        <script dangerouslySetInnerHTML={{ __html: META_PIXEL }} />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
        </noscript>
        {/* Google Analytics 4 */}
        <script dangerouslySetInnerHTML={{ __html: GA4 }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <FloatingActions />
        {/* Christmas overlay, decoration only. To remove: delete this line and the christmas-* files in src/components. */}
        <ChristmasTheme />
      </body>
    </html>
  );
}
