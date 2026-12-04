"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import CareerModal from "./CareerModal";

export const Experience = () => {
  const { language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const content =
    language === "en"
      ? {
          title: "Experience",
          subtitle: "Professional Background",
          role: "IT Web Developer",
          company: "Dewa United · Full-time / Contract",
          period: "Dec 2025 – Present",
          location: "South Tangerang, Banten",
          description:
            "Architecting and developing dynamic web applications, maintaining system stability, and managing database performance for Dewa United digital ecosystem.",
          detailsBtn: "View Full Career Details",
        }
      : {
          title: "Pengalaman",
          subtitle: "Latar Belakang Profesional",
          role: "IT Web Developer",
          company: "Dewa United · Kontrak",
          period: "Des 2025 – Sekarang",
          location: "Tangerang Selatan, Banten",
          description:
            "Merancang dan mengembangkan aplikasi web dinamis, menjaga stabilitas sistem, dan mengelola performa database untuk ekosistem digital Dewa United.",
          detailsBtn: "Lihat Detail Karir",
        };

  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
      <div className="mb-12" data-aos="fade-up">
        <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2">
          / 02. {content.title}
        </span>
        <h2 className="text-4xl font-normal tracking-tight text-[#4B3621]">
          {content.subtitle}
        </h2>
        <div className="h-px w-16 bg-[#4B362129] mt-4"></div>
      </div>

      <div
        data-aos="fade-up"
        className="bg-[#FFFDD0] rounded-3xl p-8 md:p-10 border border-[#4B362129] relative transition-all duration-200 hover:border-[#4C9A2A]"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-[#4B36211A]">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#F7F3D8] border border-[#4B362129] flex items-center justify-center p-2 flex-shrink-0">
              <img
                src="/du-universal.png"
                alt="Dewa United"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-mono text-xs text-[#4C9A2A] uppercase tracking-wider font-bold">
                Featured Experience
              </span>
              <h3 className="text-2xl font-normal text-[#4B3621] mt-1">
                {content.role}
              </h3>
              <p className="text-[#4B3621B3] text-sm mt-0.5">{content.company}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 text-xs font-mono text-[#4B3621B3]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F3D8] border border-[#4B36211A]">
              <Calendar size={14} className="text-[#4C9A2A]" />
              <span>{content.period}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F3D8] border border-[#4B36211A]">
              <MapPin size={14} className="text-[#4C9A2A]" />
              <span>{content.location}</span>
            </div>
          </div>
        </div>

        <p className="text-[#4B3621] text-lg font-light leading-relaxed mb-8">
          {content.description}
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {[
            "Full-Stack Engineering (Vue.js, Nuxt.js, React Native, Next.js, Laravel)",
            "System Maintenance & High Availability 24/7",
            "Database Optimization & MySQL Management",
            "Responsive UI/UX Refinement & Cross-Browser QA",
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#4C9A2A] mt-1 flex-shrink-0" />
              <span className="text-sm text-[#4B3621B3]">{item}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-start">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4B3621] text-[#FFFDD0] text-sm font-medium hover:bg-[#3A2919] transition-all cursor-pointer"
          >
            <Briefcase size={16} />
            <span>{content.detailsBtn}</span>
          </button>
        </div>
      </div>

      <CareerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
