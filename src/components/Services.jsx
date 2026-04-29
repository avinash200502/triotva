import { Globe, Palette, Smartphone, Cloud } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Application Development",
    description:
      "Custom web applications built for scale, security, and seamless user experiences.",
  },
  {
    icon: Palette,
    title: "Web Design",
    description:
      "Clean, conversion-focused designs that reflect your brand and engage users.",
  },
  {
    icon: Smartphone,
    title: "Android App Development",
    description:
      "Native and cross-platform mobile apps that perform brilliantly on every device.",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description:
      "Cloud architecture, migration, and DevOps to keep your systems reliable and scalable.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#EDE8E0]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] text-center">
          Our Services
        </h2>
        <p className="mt-4 text-[#6B7280] text-center max-w-2xl mx-auto">
          End-to-end digital solutions tailored to your business needs.
        </p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-xl bg-[#F8F6F1] p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#C6A75E]/15 text-[#C6A75E] mb-6">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-[#1F2937] mb-3">
                {title}
              </h3>
              <p className="text-[#6B7280] leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
