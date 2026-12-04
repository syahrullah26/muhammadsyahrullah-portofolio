"use client";

import React from "react";
import { GitHubActivity } from "@/components/githubCalendar";
import { GithubStats } from "@/components/githubStats";
import { useLanguage } from "@/context/LanguageContext";

export const GithubSection = () => {
  const { language } = useLanguage();
  const content =
    language === "en"
      ? {
          title: "GitHub Activity",
          subtitle: "Code Contributions & Metrics",
        }
      : {
          title: "Aktivitas GitHub",
          subtitle: "Kontribusi Kode & Statistik",
        };

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <div className="mb-12" data-aos="fade-up">
        <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2">
          / 05. {content.title}
        </span>
        <h2 className="text-4xl font-normal tracking-tight text-[#4B3621]">
          {content.subtitle}
        </h2>
        <div className="h-px w-16 bg-[#4B362129] mt-4"></div>
      </div>

      <div className="space-y-6 border border-[#4B362129] rounded-3xl p-6 md:p-8 bg-[#FFFDD0]">
        <div className="overflow-hidden p-6 bg-[#F7F3D8] rounded-2xl border border-[#4B36211A]">
          <GitHubActivity />
        </div>
        <div className="overflow-hidden p-6 bg-[#F7F3D8] rounded-2xl border border-[#4B36211A]">
          <GithubStats />
        </div>
      </div>
    </section>
  );
};
