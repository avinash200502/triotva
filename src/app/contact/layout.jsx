// SEO: metadata for /contact. The page itself is a client component, so its
// head tags live here. This overrides the homepage canonical inherited from
// the root layout so /contact is not treated as a duplicate of "/".
export const metadata = {
  title: "Contact Triotva | Engineering Digital Excellence",
  description:
    "Get in touch with Triotva to start your web, mobile, or cloud project.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    siteName: "Triotva",
    url: "https://www.triotva.com/contact",
    title: "Contact Triotva | Engineering Digital Excellence",
    description:
      "Get in touch with Triotva to start your web, mobile, or cloud project.",
  },
};

export default function ContactLayout({ children }) {
  return children;
}
