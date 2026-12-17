import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ---------------------------------------------------------------------------
// SEO: Brand = "Triotva", preferred/canonical domain = https://www.triotva.com
// (Do not change to non-www or http, so Google gets one consistent signal.)
// ---------------------------------------------------------------------------
const SITE_URL = "https://www.triotva.com";

export const metadata = {
  // SEO: base URL used to resolve canonical / Open Graph URLs
  metadataBase: new URL(SITE_URL),
  // SEO: homepage title with exact brand spelling
  title: "Triotva | Engineering Digital Excellence",
  description:
    "We design, build, and scale web, mobile, and cloud solutions that power business growth.",
  // SEO: single canonical URL -> https://www.triotva.com/
  alternates: {
    canonical: "/",
  },
  // SEO: allow Google to index and follow links (no noindex)
  robots: {
    index: true,
    follow: true,
  },
  // SEO: Open Graph (og:site_name = Triotva, og:url, og:title)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL + "/",
    siteName: "Triotva",
    title: "Triotva | Engineering Digital Excellence",
    description:
      "Web, mobile, and cloud solutions that power business growth.",
  },
  // SEO: favicons. Files live in /public (not src/app) because binary icons in
  // src/app crash the Turbopack production build on this setup.
  // /icon.svg is added automatically from src/app/icon.svg.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // SEO: Twitter/X card metadata
  twitter: {
    card: "summary_large_image",
    title: "Triotva | Engineering Digital Excellence",
    description:
      "Web, mobile, and cloud solutions that power business growth.",
  },
};

// SEO: WebSite structured data (JSON-LD) - tells Google the site name is "Triotva".
// Only one WebSite schema exists; update it here instead of adding another.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Triotva",
  url: SITE_URL + "/",
  alternateName: "triotva.com",
};

// SEO: Organization structured data (JSON-LD). Uses only details already on the
// site (name, URL, tagline, logo, contact email). Do not add a second Organization.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Triotva",
  url: SITE_URL + "/",
  logo: SITE_URL + "/icon.png",
  description: "Engineering Digital Excellence for Modern Businesses",
  email: "admin@triotva.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
