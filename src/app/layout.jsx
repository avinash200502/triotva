import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Triotva | Engineering Digital Excellence for Modern Businesses",
  description:
    "We design, build, and scale web, mobile, and cloud solutions that power business growth.",
  openGraph: {
    title: "Triotva | Engineering Digital Excellence",
    description:
      "Web, mobile, and cloud solutions that power business growth.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
