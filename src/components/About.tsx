"use client";

import React, { useState } from "react";
import CareerModal from "./CareerModal";
import { useLanguage } from "@/context/LanguageContext";

export const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { language } = useLanguage();
  const content =
    language === "en"
      ? {
          title: "About Me",
          subtitle: "Engineering Digital Precision",
          description:
            "I'm a full-stack web developer with a passion for building modern, performant, and scalable web applications. Starting my journey in 2021 driven by curiosity about how web architecture works, I now craft robust digital systems and impactful user experiences, currently contributing as an IT Web Developer at Dewa United.",
          resumeBtn: "View Resume",
          careerBtn: "View Career History",
        }
      : {
          title: "Tentang Saya",
          subtitle: "Ketepatan & Rekayasa Digital",
          description:
            "Saya adalah seorang full-stack web developer dengan semangat membangun aplikasi web yang modern, performant, dan scalable. Memulai perjalanan sejak 2021 atas dasar ketertarikan pada arsitektur web, kini saya fokus menciptakan sistem digital yang andal dan pengalaman pengguna yang bermakna, serta berkontribusi sebagai IT Web Developer di Dewa United.",
          resumeBtn: "Lihat Resume",
          careerBtn: "Lihat Riwayat Karir",
        };

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12" data-aos="fade-up">
        <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2">
          / 01. {content.title}
        </span>
        <h2 className="text-4xl font-normal tracking-tight text-[#4B3621]">
          {content.subtitle}
        </h2>
        <div className="h-px w-16 bg-[#4B362129] mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div data-aos="fade-right" className="space-y-6">
          <p className="text-[#4B3621] text-lg font-light leading-relaxed text-justify">
            {content.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="/cv_muhammadsyahrullah.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-[#4B3621] py-3.5 px-6 border border-[#4B362129] rounded-lg hover:border-[#4C9A2A] hover:text-[#4C9A2A] transition-all duration-200"
            >
              <span>{content.resumeBtn}</span>
            </a>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider font-bold bg-[#4B3621] text-[#FFFDD0] py-3.5 px-6 rounded-lg hover:bg-[#3A2919] transition-all duration-200 cursor-pointer"
            >
              <span>{content.careerBtn}</span>
            </button>
          </div>
        </div>

        <div data-aos="zoom-in" className="flex justify-center">
          <div className="relative w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-[#4B362129] bg-[#F7F3D8]">
            <img
              src="/ms.jpg"
              alt="Muhammad Syahrullah"
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>

      <CareerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
