"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { EditorialHero3D } from "./EditorialHero3D";

export const Hero = () => {
  const { language } = useLanguage();
  const content =
    language === "en"
      ? {
          eyebrow: "Full-Stack Web Developer & IT Systems",
          title: "Engineering precision, scalable web architectures, and digital products.",
          description:
            "Specializing in full-stack development, backend reliability, and modern UI systems. Currently building high-performance web applications and digital ecosystems at Dewa United (including Dewa United Store, Project Manager Dashboard, and Dewa United Overtime).",
          contactBtn: "Get in Touch",
          projectBtn: "Explore Selected Work",
        }
      : {
          eyebrow: "Full-Stack Web Developer & Sistem IT",
          title: "Rekayasa presisi, arsitektur web yang scalable, dan produk digital.",
          description:
            "Spesialisasi dalam pengembangan full-stack, keandalan backend, dan sistem UI modern. Saat ini membangun aplikasi web berkinerja tinggi dan ekosistem digital di Dewa United (termasuk Dewa United Store, Project Manager Dashboard, dan Dewa United Overtime).",
          contactBtn: "Hubungi Saya",
          projectBtn: "Jelajahi Karya Pilihan",
        };

  return (
    <section className="relative min-h-[calc(100vh-76px)] flex flex-col justify-center px-6 md:px-12 max-w-[1280px] mx-auto py-24 overflow-hidden">
      {/* Editorial 3D Background Canvas */}
      <EditorialHero3D />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-b border-[#4B362129] pb-20">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.64px] text-[#4C9A2A]">
            <span>/ 00</span>
            <span className="w-8 h-px bg-[#4C9A2A]"></span>
            <span>{content.eyebrow}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-[64px] font-normal tracking-[-1.15px] text-[#4B3621] leading-[1.05]">
            Muhammad Syahrullah
          </h1>

          <p className="text-xl sm:text-2xl font-light text-[#4B3621] leading-[1.4] max-w-3xl">
            {content.title}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
          <a
            href="#projects"
            className="px-6 py-3.5 bg-[#4B3621] text-[#FFFDD0] font-medium rounded-lg text-sm text-center transition-all hover:bg-[#3A2919]"
          >
            {content.projectBtn}
          </a>
          <a
            href="#contact"
            className="px-6 py-3.5 bg-transparent text-[#4B3621] font-medium rounded-lg border border-[#4B362129] text-sm text-center transition-all hover:border-[#4C9A2A]"
          >
            {content.contactBtn}
          </a>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 text-sm text-[#4B3621B3]">
        <div>
          <span className="font-mono uppercase text-xs tracking-wider text-[#4B3621] block mb-1">
            Role / Affiliation
          </span>
          IT Web Developer at Dewa United (South Tangerang, Banten)
        </div>
        <div>
          <span className="font-mono uppercase text-xs tracking-wider text-[#4B3621] block mb-1">
            Core Expertise
          </span>
          Full-Stack Web Engineering, Vue.js, Nuxt.js, React, Next.js, Laravel, MySQL
        </div>
        <div>
          <span className="font-mono uppercase text-xs tracking-wider text-[#4B3621] block mb-1">
            Focus
          </span>
          Scalable Web Systems, Store Redesign, Overtime & Project Dashboards
        </div>
      </div>
    </section>
  );
};
