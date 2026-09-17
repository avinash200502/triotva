import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.triotva.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Triotva | Engineering Digital Excellence",
  description:
    "We design, build, and scale web, mobile, and cloud solutions that power business growth.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL + "/",
    siteName: "Triotva",
    title: "Triotva | Engineering Digital Excellence",
    description:
      "Web, mobile, and cloud solutions that power business growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Triotva | Engineering Digital Excellence",
    description:
      "Web, mobile, and cloud solutions that power business growth.",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Triotva",
  url: SITE_URL + "/",
  alternateName: "triotva.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
