import { Layers, Shield, Gauge, Server } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Scalable Architecture",
    description:
      "Systems designed to grow with your business without costly rewrites.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description:
      "Best practices for security and reliability so your data and users stay protected.",
  },
  {
    icon: Gauge,
    title: "Performance Optimized",
    description:
      "Fast load times and smooth experiences that keep users engaged.",
  },
  {
    icon: Server,
    title: "Cloud-Ready Infrastructure",
    description:
      "Deploy and scale on leading cloud platforms with confidence.",
  },
];

export default function WhyChoose() {
  return (
    <section id="about" className="py-24 bg-[#EDE8E0]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] text-center">
          Why Choose Triotva
        </h2>
        <p className="mt-4 text-[#6B7280] text-center max-w-2xl mx-auto">
          Built for enterprises that demand quality and reliability.
        </p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#C6A75E]/15 text-[#C6A75E] mb-4">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-[#1F2937] mb-2">
                {title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
