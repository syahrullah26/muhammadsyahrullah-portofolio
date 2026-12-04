"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectsData } from "@/constants/data";
import { ArrowUpRight } from "lucide-react";

export const Projects = () => {
  const { language } = useLanguage();
  const projects = ProjectsData[language as keyof typeof ProjectsData];
  const content =
    language === "en"
      ? {
          title: "Selected Work",
          subtitle: "Featured Full-Stack Projects & Case Studies",
        }
      : {
          title: "Karya Pilihan",
          subtitle: "Proyek Full-Stack & Studi Kasus Unggulan",
        };

  return (
    <section id="projects" className="py-24 px-6 max-w-[1280px] mx-auto">
      <div className="mb-16" data-aos="fade-up">
        <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2">
          / 03. {content.title}
        </span>
        <h2 className="text-4xl font-normal tracking-tight text-[#4B3621]">
          {content.subtitle}
        </h2>
        <div className="h-px w-16 bg-[#4B362129] mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={project.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="group bg-[#FFFDD0] border border-[#4B362129] rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-[#4C9A2A] transition-all duration-200"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video border border-[#4B36211A] bg-[#F7F3D8]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-[#4C9A2A] uppercase tracking-wider">
                  0{project.id} / Project
                </span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-[#4B362129] hover:bg-[#4B3621] hover:text-[#FFFDD0] hover:border-[#4B3621] transition-all"
                  aria-label="View project link"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <h3 className="text-2xl font-normal text-[#4B3621] mb-3">
                {project.title}
              </h3>

              <p className="text-[#4B3621B3] text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#4B36211A]">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] uppercase tracking-wider text-[#4B3621] py-1 px-3 rounded-md bg-[#F7F3D8] border border-[#4B36211A]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
