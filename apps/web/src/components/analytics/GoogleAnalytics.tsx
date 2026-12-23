"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GOOGLE_ADS_ID = "AW-17812500793";

/* ── Page-view tracker (must be inside Suspense for useSearchParams) ── */
function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_ID) return;
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");
    // On the first page of a visit this effect usually runs before the
    // afterInteractive gtag scripts have executed. Previously it returned
    // early and never retried, so the landing page view was lost (GA showed
    // page views for ~61 of 227 users). Retry briefly until gtag exists.
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const send = () => {
      if (typeof window.gtag === "function") {
        window.gtag("config", GA_ID, { page_path: url });
        return;
      }
      if (attempts++ < 50) timer = setTimeout(send, 200); // up to ~10s
    };
    send();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [pathname, searchParams]);

  return null;
}

/* ── Main component — drop into root layout ── */
export function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            page_path: window.location.pathname,
            send_page_view: false
          });
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
