"use client";

import React from "react";
import { GitGraph, BarChart3, Code2, Flame } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const GithubStats = () => {
  const username = "syahrullah26";

  const summaryParams =
    "bg_color=FFFDD0&title_color=4C9A2A&text_color=4B3621&icon_color=4C9A2A&hide_border=true";
  const streakParams =
    "background=FFFDD0&ring=4C9A2A&fire=4C9A2A&currStreakNum=4C9A2A&sideNums=4B3621&sideLabels=4B3621&dates=4B3621&stroke=4B3621&hide_border=true";

  const statsUrl = `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&${summaryParams}`;
  const stats2Url = `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${username}&${summaryParams}`;
  const streakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${username}&${streakParams}`;
  const langUrl = `https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=${username}&${summaryParams}`;
  const langByRepoUrl = `https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${username}&${summaryParams}`;

  const { language } = useLanguage();
  const content =
    language === "en"
      ? {
          kicker: "GitHub Activity",
          title: "Contribution & Code",
          accent: "Overview",
          quote: '"Sometimes you gotta run before you can walk." – Tony Stark',
        }
      : {
          kicker: "Aktivitas GitHub",
          title: "Ringkasan Kontribusi",
          accent: "& Kode",
          quote: '"Sometimes you gotta run before you can walk." – Tony Stark',
        };

  return (
    <section
      className="py-24 px-6 max-w-7xl mx-auto text-[#4B3621] border-t border-[#4B3621]/15"
      id="github"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#4B3621]/15">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4C9A2A] mb-2 flex items-center gap-2">
            <GitGraph size={15} />
            <span>{content.kicker}</span>
          </p>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight text-[#4B3621]">
            {content.title}{" "}
            <span className="text-[#4C9A2A]">{content.accent}</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#4B3621]/70">@{username}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 group relative border border-[#4B3621]/20 bg-[#F7F3D8]/60 p-3 hover:border-[#4C9A2A]/60 transition-colors">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#4B3621]/10 text-xs font-mono text-[#4B3621]/70">
            <span>Profile Details</span>
            <BarChart3 className="text-[#4C9A2A]" size={16} />
          </div>
          <img
            src={statsUrl}
            alt="GitHub Profile Details"
            className="w-full h-auto"
            loading="lazy"
          />
        </div>

        <div className="lg:col-span-4 group relative border border-[#4B3621]/20 bg-[#F7F3D8]/60 p-3 hover:border-[#4C9A2A]/60 transition-colors flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#4B3621]/10 text-xs font-mono text-[#4B3621]/70">
            <span>Contribution Streak</span>
            <Flame className="text-[#4C9A2A]" size={16} />
          </div>
          <div className="my-auto">
            <img
              src={streakUrl}
              alt="GitHub Streak"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[#4B3621]/20 bg-[#F7F3D8]/60 p-3 hover:border-[#4C9A2A]/60 transition-colors">
            <img
              src={langUrl}
              alt="Most Commit Languages"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          <div className="border border-[#4B3621]/20 bg-[#F7F3D8]/60 p-3 hover:border-[#4C9A2A]/60 transition-colors">
            <img
              src={langByRepoUrl}
              alt="Most Repo Languages"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          <div className="border border-[#4B3621]/20 bg-[#F7F3D8]/60 p-3 hover:border-[#4C9A2A]/60 transition-colors">
            <img
              src={stats2Url}
              alt="Stats GitHub 2"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-[#4B3621]/15 flex justify-center items-center gap-2.5 text-[#4B3621]/70 text-sm italic">
        <Code2 size={15} className="text-[#4C9A2A] shrink-0" />
        <span>{content.quote}</span>
      </div>
    </section>
  );
};
