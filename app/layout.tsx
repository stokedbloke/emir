// App Layout: Provides global layout, theme provider, and shared UI for all pages
// This file wraps all pages with global styles, theme provider, and layout structure.
//
// - Applies global CSS
// - Wraps children with ThemeProvider for dark/light mode
// - Renders page content via {children}
// - Theme classes/styles are managed by ThemeProvider to avoid hydration mismatches
import "./globals.css"
import type { Metadata } from "next"
import Script from "next/script"
import { ThemeProvider } from "@/components/theme-provider"

// The browser tab icon is app/icon.svg, which Next.js links automatically.
export const metadata: Metadata = {
  title: "VocalMirror",
  description: "A private, hands-free voice journal that listens and reflects your words back without judgment.",
}

// Google Analytics 4: page visits and where they came from. The same property
// is used by call.vocalmirror.io. Only on the live site, and never for a
// browser that asks not to be tracked. Nothing a person says or writes is sent.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-8H10836J55"
const GA_ON = process.env.NODE_ENV === "production" && /^G-[A-Z0-9]{4,20}$/.test(GA_ID)
const GA_SNIPPET = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (/(^|\\.)vocalmirror\\.io$/.test(location.hostname) && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1') {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
}
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
        {GA_ON && (
          <Script id="google-analytics" strategy="afterInteractive">
            {GA_SNIPPET}
          </Script>
        )}
      </body>
    </html>
  )
}
