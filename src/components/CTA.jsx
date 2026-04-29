import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 bg-[#EDE8E0]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] max-w-3xl mx-auto leading-tight">
          Let&apos;s Build Something Exceptional Together.
        </h2>
        <p className="mt-6 text-[#6B7280] text-lg max-w-xl mx-auto">
          Ready to turn your vision into reality? Get in touch and we&apos;ll
          take it from there.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center mt-10 rounded-xl bg-[#C6A75E] px-10 py-4 text-base font-semibold text-white shadow-lg hover:bg-[#B8964E] hover:shadow-xl transition-all duration-200"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
