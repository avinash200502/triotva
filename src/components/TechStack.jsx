"use client";

import { useEffect, useRef, useState } from "react";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const categories = [
  {
    title: "Frontend",
    items: [
      { name: "React",       logo: `${CDN}/react/react-original.svg` },
      { name: "Next.js",     logo: `${CDN}/nextjs/nextjs-original.svg` },
      { name: "HTML5",       logo: `${CDN}/html5/html5-original.svg` },
      { name: "CSS3",        logo: `${CDN}/css3/css3-original.svg` },
      { name: "Tailwind",    logo: `${CDN}/tailwindcss/tailwindcss-original.svg` },
      { name: "JavaScript",  logo: `${CDN}/javascript/javascript-original.svg` },
      { name: "TypeScript",  logo: `${CDN}/typescript/typescript-original.svg` },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js",     logo: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "Express.js",  logo: `${CDN}/express/express-original.svg` },
      { name: "PHP",         logo: `${CDN}/php/php-original.svg` },
      { name: "Laravel",     logo: `${CDN}/laravel/laravel-original.svg` },
      { name: "Java",        logo: `${CDN}/java/java-original.svg` },
      { name: "Spring Boot", logo: `${CDN}/spring/spring-original.svg` },
    ],
  },
  {
    title: "Mobile",
    items: [
      { name: "Android",  logo: `${CDN}/android/android-original.svg` },
      { name: "Kotlin",   logo: `${CDN}/kotlin/kotlin-original.svg` },
      { name: "Flutter",  logo: `${CDN}/flutter/flutter-original.svg` },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS",        logo: `${CDN}/amazonwebservices/amazonwebservices-plain-wordmark.svg` },
      { name: "GCP",        logo: `${CDN}/googlecloud/googlecloud-original.svg` },
      { name: "Azure",      logo: `${CDN}/azure/azure-original.svg` },
      { name: "Docker",     logo: `${CDN}/docker/docker-original.svg` },
      { name: "Kubernetes", logo: `${CDN}/kubernetes/kubernetes-original.svg` },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB",    logo: `${CDN}/mongodb/mongodb-original.svg` },
      { name: "MySQL",      logo: `${CDN}/mysql/mysql-original.svg` },
      { name: "PostgreSQL", logo: `${CDN}/postgresql/postgresql-original.svg` },
      { name: "Firebase",   logo: `${CDN}/firebase/firebase-original.svg` },
    ],
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, inView];
}

function CategoryRow({ title, items }) {
  const [ref, inView] = useInView(0.1);

  return (
    <div ref={ref}>
      {/* Category label — slides in from left */}
      <h3
        className={`text-base font-semibold text-[#6B7280] uppercase tracking-widest mb-6 border-b border-[#EDE8E0] pb-3
          transition-all duration-700 ease-out
          ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"}`}
      >
        {title}
      </h3>

      {/* Tech cards — stagger fade up */}
      <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {items.map(({ name, logo }, i) => (
          <li
            key={name}
            className={`group flex flex-col items-center gap-2.5 rounded-xl bg-white border border-[#EDE8E0] p-4 shadow-sm cursor-default
              transition-all duration-500 ease-out
              hover:scale-110 hover:shadow-xl hover:border-[#C6A75E]/50 hover:bg-[#FFFCF5]
              ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: inView ? `${i * 65 + 120}ms` : "0ms" }}
          >
            <img
              src={logo}
              alt={`${name} logo`}
              width={40}
              height={40}
              className="h-10 w-10 object-contain transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
              loading="lazy"
            />
            <span className="text-[11px] font-medium text-[#6B7280] text-center leading-tight transition-colors duration-200 group-hover:text-[#C6A75E]">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechStack() {
  const [headerRef, headerInView] = useInView(0.2);

  return (
    <section id="tech-stack" className="py-24 bg-[#F8F6F1]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header — fades + slides up */}
        <div ref={headerRef}>
          <h2
            className={`text-3xl sm:text-4xl font-bold text-[#1F2937] text-center
              transition-all duration-700 ease-out
              ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Our Technology Expertise
          </h2>
          <p
            className={`mt-4 text-[#6B7280] text-center max-w-2xl mx-auto
              transition-all duration-700 ease-out
              ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "120ms" }}
          >
            We leverage modern and scalable technologies.
          </p>
        </div>

        <div className="mt-16 space-y-14">
          {categories.map(({ title, items }) => (
            <CategoryRow key={title} title={title} items={items} />
          ))}
        </div>
      </div>
    </section>
  );
}
