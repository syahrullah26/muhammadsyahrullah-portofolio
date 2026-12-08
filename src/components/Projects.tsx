"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectsData } from "@/constants/data";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Layers,
  Calendar,
  UserCheck,
  Sparkles,
} from "lucide-react";

export const Projects = () => {
  const { language } = useLanguage();
  const rawProjects = ProjectsData[language as keyof typeof ProjectsData];

  const [filter, setFilter] = useState<string>("All");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const content =
    language === "en"
      ? {
          title: "Selected Work",
          subtitle: "Featured Projects & Case Studies",
          all: "All Projects",
          fullstack: "Full-Stack",
          frontend: "Frontend",
          mobile: "Mobile",
          role: "Role",
          duration: "Duration",
          viewProject: "Live Demo",
          viewCode: "Source Code",
          slideHint: "Auto-playing every 3s • Swipe or use arrows to navigate",
        }
      : {
          title: "Karya Pilihan",
          subtitle: "Proyek Full-Stack & Studi Kasus Unggulan",
          all: "Semua Proyek",
          fullstack: "Full-Stack",
          frontend: "Frontend",
          mobile: "Mobile",
          role: "Peran",
          duration: "Durasi",
          viewProject: "Demo Langsung",
          viewCode: "Kode Sumber",
          slideHint: "Berputar otomatis tiap 3 dtk • Geser atau gunakan panah",
        };

  // Filter projects based on category
  const projects =
    filter === "All"
      ? rawProjects
      : rawProjects.filter(
          (p) =>
            p.category === filter ||
            (filter === "Full-Stack" &&
              (!p.category || p.category === "Full-Stack")),
        );

  // Autoplay carousel every 3 seconds
  useEffect(() => {
    if (isPaused || projects.length <= 1) return;

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 3000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, isPaused, projects.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const currentProject = projects[currentIndex] || projects[0];

  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-[1280px] mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div
        className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        data-aos="fade-up"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.64px] text-[#4B3621B3] block mb-2 flex items-center gap-2">
            <Sparkles size={14} className="text-[#4C9A2A]" /> / 03.{" "}
            {content.title}
          </span>
          <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-[#4B3621]">
            {content.subtitle}
          </h2>
          <div className="h-px w-20 bg-[#4B362129] mt-4"></div>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap gap-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {["All", "Full-Stack", "Frontend", "Mobile"].map((cat) => {
            const labelKey =
              cat === "All"
                ? content.all
                : cat === "Full-Stack"
                  ? content.fullstack
                  : cat === "Frontend"
                    ? content.frontend
                    : content.mobile;
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setCurrentIndex(0);
                }}
                className={`font-mono text-xs px-4 py-2 rounded-xl transition-all duration-300 border ${
                  isActive
                    ? "bg-[#4B3621] text-[#FFFDD0] border-[#4B3621] shadow-md"
                    : "bg-[#FFFDD0] text-[#4B3621] border-[#4B362129] hover:border-[#4C9A2A]"
                }`}
              >
                {labelKey}
              </button>
            );
          })}
        </div>
      </div>

      {/* Carousel Container */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {/* Main Carousel Card */}
        <div className="bg-[#FFFDD0] border border-[#4B362129] rounded-3xl p-6 md:p-10 shadow-xl transition-all duration-500 relative overflow-hidden backdrop-blur-sm">
          {/* Subtle background decorative gradient glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4C9A2A]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column: Project Image Showcase */}
            <div className="lg:col-span-7 group relative">
              <div className="relative overflow-hidden rounded-2xl aspect-video border border-[#4B36211A] bg-[#F7F3D8] shadow-inner">
                <img
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Floating Category Badge */}
                <div className="absolute top-4 left-4 bg-[#4B3621]/80 backdrop-blur-md text-[#FFFDD0] px-3 py-1 rounded-lg font-mono text-xs tracking-wider border border-[#FFFDD0]/20">
                  {currentProject.category || "Full-Stack"}
                </div>

                {/* Floating Index indicator */}
                <div className="absolute top-4 right-4 bg-[#FFFDD0]/90 backdrop-blur-md text-[#4B3621] px-3 py-1 rounded-lg font-mono text-xs font-semibold border border-[#4B362129]">
                  0{currentIndex + 1} / 0{projects.length}
                </div>
              </div>

              {/* Quick links overlay bar */}
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={currentProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 rounded-xl bg-[#4B3621] text-[#FFFDD0] hover:bg-[#4C9A2A] transition-all duration-300 font-mono text-xs flex items-center justify-center gap-2 shadow-md group/btn"
                >
                  <span>{content.viewProject}</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                  />
                </a>

                {currentProject.github && (
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-xl border border-[#4B362129] text-[#4B3621] hover:border-[#4B3621] hover:bg-[#F7F3D8] transition-all duration-300 font-mono text-xs flex items-center justify-center gap-2"
                  >
                    <ArrowUpRight size={16} />
                    <span className="hidden sm:inline">{content.viewCode}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Project Details & Metrics */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-[#4C9A2A] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Layers size={14} /> Featured Case Study
                  </span>

                  {/* Pause/Play indicator */}
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="text-[#4B362166] hover:text-[#4B3621] text-xs font-mono flex items-center gap-1 bg-[#F7F3D8] px-2 py-1 rounded-md border border-[#4B36211A] transition-colors"
                    title={isPaused ? "Resume autoplay" : "Pause autoplay"}
                  >
                    {isPaused ? (
                      <Play size={12} className="text-[#4C9A2A]" />
                    ) : (
                      <Pause size={12} />
                    )}
                    <span>{isPaused ? "Paused" : "3s Auto"}</span>
                  </button>
                </div>

                <h3 className="text-3xl font-normal text-[#4B3621] mb-3 tracking-tight">
                  {currentProject.title}
                </h3>

                <p className="text-[#4B3621] text-sm leading-relaxed mb-4 font-normal">
                  {currentProject.longDescription || currentProject.description}
                </p>

                {/* Role & Duration Metadata */}
                {(currentProject.role || currentProject.duration) && (
                  <div className="grid grid-cols-2 gap-3 py-3 my-3 border-y border-[#4B36211A] bg-[#F7F3D8]/50 px-4 rounded-xl">
                    {currentProject.role && (
                      <div className="flex items-center gap-2">
                        <UserCheck size={16} className="text-[#4C9A2A]" />
                        <div>
                          <div className="text-[10px] uppercase font-mono text-[#4B362188]">
                            {content.role}
                          </div>
                          <div className="text-xs font-semibold text-[#4B3621]">
                            {currentProject.role}
                          </div>
                        </div>
                      </div>
                    )}
                    {currentProject.duration && (
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-[#4C9A2A]" />
                        <div>
                          <div className="text-[10px] uppercase font-mono text-[#4B362188]">
                            {content.duration}
                          </div>
                          <div className="text-xs font-semibold text-[#4B3621]">
                            {currentProject.duration}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Impact Metrics Badges */}
                {currentProject.metrics &&
                  currentProject.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {currentProject.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="bg-[#F7F3D8] p-2.5 rounded-xl border border-[#4B36211A] text-center"
                        >
                          <div className="text-sm font-bold text-[#4C9A2A]">
                            {m.value}
                          </div>
                          <div className="text-[10px] font-mono text-[#4B362188] uppercase truncate">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
              </div>

              {/* Tech Stack Pills */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#4B362188] mb-2">
                  Technologies Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] uppercase tracking-wider text-[#4B3621] py-1 px-3 rounded-lg bg-[#F7F3D8] border border-[#4B36211A] shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Controls & Navigation Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <div className="text-xs font-mono text-[#4B362188] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4C9A2A] animate-pulse"></span>
            {content.slideHint}
          </div>

          <div className="flex items-center gap-3">
            {/* Dots Pagination */}
            <div className="flex items-center gap-1.5 mr-2">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-8 bg-[#4C9A2A]"
                      : "w-2 bg-[#4B362129] hover:bg-[#4B362166]"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-[#4B362129] bg-[#FFFDD0] text-[#4B3621] hover:bg-[#4B3621] hover:text-[#FFFDD0] hover:border-[#4B3621] transition-all shadow-sm"
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-[#4B362129] bg-[#FFFDD0] text-[#4B3621] hover:bg-[#4B3621] hover:text-[#FFFDD0] hover:border-[#4B3621] transition-all shadow-sm"
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
