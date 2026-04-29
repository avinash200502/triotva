import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-24"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#F8F6F1] via-[#F8F6F1] to-[#EDE8E0]/60"
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1F2937] tracking-tight max-w-4xl mx-auto leading-[1.15]">
          Engineering Digital Excellence for Modern Businesses
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
          We design, build, and scale web, mobile, and cloud solutions that
          power business growth.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-[#C6A75E] px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-[#B8964E] hover:shadow-xl transition-all duration-200 w-full sm:w-auto"
          >
            Start Your Project
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center rounded-xl border-2 border-[#C6A75E] px-8 py-4 text-base font-semibold text-[#1F2937] hover:bg-[#C6A75E]/10 transition-all duration-200 w-full sm:w-auto"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
