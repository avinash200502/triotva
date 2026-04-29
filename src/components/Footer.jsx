import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#tech-stack", label: "Tech Stack" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = [
  "Web Development",
  "Web Design",
  "Android Apps",
  "Cloud Services",
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1F2937] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/triotva.svg"
                alt="Triotva logo"
                width={24}
                height={30}
                className="h-8 w-auto"
              />
              <span className="text-white font-bold text-xl tracking-tight">Triotva</span>
            </Link>
            <p className="mt-4 text-[#9CA3AF] text-sm leading-relaxed max-w-xs">
              Engineering digital excellence for modern businesses.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#9CA3AF] hover:text-[#C6A75E] transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <span className="text-[#9CA3AF] text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <p className="text-[#9CA3AF] text-sm">
              Get in touch for projects and partnerships.
            </p>
            <a
              href="mailto:admin@triotva.com"
              className="mt-2 inline-block text-[#C6A75E] hover:underline text-sm"
            >
              admin@triotva.com
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[#374151] text-center text-[#9CA3AF] text-sm">
          &copy; {new Date().getFullYear()} Triotva. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
