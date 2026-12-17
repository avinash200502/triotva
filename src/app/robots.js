const SITE_URL = "https://www.triotva.com";

// SEO: generates /robots.txt. Public pages are crawlable; only the API is blocked.
// Also points Google to the sitemap.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
