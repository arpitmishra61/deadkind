"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const GTM_ID = "GTM-KSRZ4R8Q";

// Admin pages are internal — never send them to analytics.
const EXCLUDED_PREFIXES = ["/dashboard/admin"];

export default function GoogleTagManager() {
  const pathname = usePathname() || "";
  if (EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return null;
  }

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      <Script id="gtm-src" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
    </>
  );
}
