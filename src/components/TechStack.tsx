"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export const TechStack = () => {
  const { language } = useLanguage();
  const content =
    language === "en"
      ? {
          title: "Capabilities",
          subtitle: "Technologies & Tooling",
        }
      : {
          title: "Kapabilitas",
          subtitle: "Teknologi & Alat Bantu",
        };

  const skills = [
    { id: "html", name: "HTML5" },
    { id: "css", name: "CSS3" },
    { id: "javascript", name: "JavaScript" },
    { id: "python", name: "Python" },
    { id: "tailwind", name: "Tailwind" },
    { id: "bootstrap", name: "Bootstrap" },
    { id: "react", name: "React" },
    { id: "nextjs", name: "Next.js" },
    { id: "vue", name: "Vue.js" },
    { id: "nuxtjs", name: "Nuxt.js" },
    { id: "laravel", name: "Laravel" },
    { id: "mysql", name: "MySQL" },
    { id: "git", name: "Git" },
    { id: "typescript", name: "TypeScript" },
  ];

  return (
    <section id="stack" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12" data-aos="fade-up">
        <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2">
          / 04. {content.title}
        </span>
        <h2 className="text-4xl font-normal tracking-tight text-[#4B3621]">
          {content.subtitle}
        </h2>
        <div className="h-px w-16 bg-[#4B362129] mt-4"></div>
      </div>

      <div
        data-aos="fade-up"
        className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 p-8 bg-[#FFFDD0] rounded-3xl border border-[#4B362129]"
      >
        {skills.map((skill, index) => (
          <div
            key={skill.id}
            data-aos="fade-up"
            data-aos-delay={index * 50}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#F7F3D8] border border-[#4B36211A] group hover:border-[#4C9A2A] transition-all duration-200"
          >
            <img
              src={`https://skillicons.dev/icons?i=${skill.id}`}
              alt={skill.name}
              className="w-10 h-10 mb-2 transition-transform duration-200 group-hover:scale-110"
            />
            <span className="font-mono text-xs text-[#4B3621] uppercase tracking-wider font-medium">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
