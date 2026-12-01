'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { GA_MEASUREMENT_ID } from '@/lib/site'

// Google Analytics 4. Loaded after the page is idle so it does not hurt Core Web Vitals,
// and never on the admin panel (staff visits must not count as customer traffic).
// Enhanced measurement (enabled in GA) already tracks SPA route changes via the History API.
export function Analytics() {
  const pathname = usePathname()
  if (!GA_MEASUREMENT_ID || pathname?.startsWith('/admin')) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}
