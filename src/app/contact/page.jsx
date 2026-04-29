"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, ArrowLeft, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "admin@triotva.com",
    href: "mailto:admin@triotva.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 90143 52209",
    href: "tel:+919014352209",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 1–2 business days",
    href: null,
  },
];

const subjects = [
  "Web Development",
  "Web Design",
  "Mobile App Development",
  "Cloud & DevOps",
  "General Inquiry",
  "Partnership",
  "Other",
];

const INITIAL = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(INITIAL);
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Navbar */}
      <header className="bg-[#F8F6F1]/90 backdrop-blur-md border-b border-[#EDE8E0] sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/triotva.svg" alt="Triotva" width={26} height={34} className="h-8 w-auto" />
            <span className="text-[#1F2937] font-bold text-xl tracking-tight">Triotva</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7280] hover:text-[#C6A75E] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        {/* Page header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#C6A75E] mb-3">
            Get in touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1F2937] leading-tight">
            Let&apos;s Build Something
            <br className="hidden sm:block" />
            <span className="text-[#C6A75E]"> Great Together</span>
          </h1>
          <p className="mt-5 text-[#6B7280] text-lg max-w-xl mx-auto leading-relaxed">
            Have a project in mind? We&apos;d love to hear about it. Send us a message
            and we&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* ── Contact Info (left sidebar) ── */}
          <aside className="lg:col-span-2 space-y-4">
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 bg-white rounded-2xl border border-[#EDE8E0] p-5 shadow-sm"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#C6A75E]/10 flex items-center justify-center">
                  <Icon size={18} className="text-[#C6A75E]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-[#1F2937] font-medium text-sm hover:text-[#C6A75E] transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-[#1F2937] font-medium text-sm">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Brand statement card */}
            <div className="bg-[#1F2937] rounded-2xl p-6 mt-2">
              <Image src="/triotva.svg" alt="Triotva" width={26} height={34} className="h-8 w-auto mb-3" />
              <p className="text-[#9CA3AF] text-sm leading-relaxed">
                Engineering digital excellence for modern businesses — from idea to
                launch, we&apos;ve got you covered.
              </p>
            </div>
          </aside>

          {/* ── Contact Form (right) ── */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-[#EDE8E0] shadow-sm p-8">

              {/* Success state */}
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#1F2937] mb-2">Message Sent!</h2>
                  <p className="text-[#6B7280] max-w-sm">
                    Thanks for reaching out. We&apos;ve sent a confirmation to your email
                    and will reply within 1–2 business days.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C6A75E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B8964E] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="text-xl font-bold text-[#1F2937] mb-6">Send us a message</h2>

                  {/* Error banner */}
                  {status === "error" && (
                    <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                      <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <p className="text-red-700 text-sm">{errorMsg}</p>
                    </div>
                  )}

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-[#EDE8E0] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#C4BBAF] focus:outline-none focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full rounded-xl border border-[#EDE8E0] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#C4BBAF] focus:outline-none focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 transition"
                      />
                    </div>
                  </div>

                  {/* Phone + Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Phone <span className="text-[#C4BBAF] font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 00000 00000"
                        className="w-full rounded-xl border border-[#EDE8E0] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#C4BBAF] focus:outline-none focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Subject <span className="text-red-400">*</span>
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-[#EDE8E0] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1F2937] focus:outline-none focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 transition appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select a subject…</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project, goals, timeline, or anything else you'd like us to know…"
                      className="w-full rounded-xl border border-[#EDE8E0] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#C4BBAF] focus:outline-none focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 transition resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#C6A75E] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#B8964E] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs text-[#9CA3AF]">
                    We&apos;ll never share your information. See our{" "}
                    <span className="underline cursor-pointer hover:text-[#C6A75E] transition-colors">
                      privacy policy
                    </span>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer strip */}
      <footer className="border-t border-[#EDE8E0] mt-10 py-6 text-center text-sm text-[#9CA3AF]">
        &copy; {new Date().getFullYear()} Triotva. All rights reserved.
      </footer>
    </div>
  );
}
