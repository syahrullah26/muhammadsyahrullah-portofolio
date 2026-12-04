"use client";

import React, { useMemo, useEffect } from "react";
import { X, Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface CareerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CareerModal = ({ isOpen, onClose }: CareerModalProps) => {
  const durationText = useMemo(() => {
    const startDate = new Date(2025, 11, 1);
    const today = new Date();

    const years = today.getFullYear() - startDate.getFullYear();
    const months = today.getMonth() - startDate.getMonth() + years * 12;

    if (months < 1) return "Baru bergabung";
    if (months >= 12) {
      const y = Math.floor(months / 12);
      const m = months % 12;
      return `${y} yr ${m > 0 ? `${m} mo` : ""}`.trim();
    }
    return `${months} mo`;
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const responsibilities = [
    "Full-Stack Engineering: Architect and develop dynamic web features using Vue.js, Nuxt.js, React Native, Next.js, and Laravel.",
    "System Maintenance & Stability: Ensure 24/7 website availability by performing regular system audits and security patches.",
    "Database Architecture: Optimize and manage MySQL databases, ensuring data integrity and efficient query execution.",
    "UI/UX Optimization: Continuous refinement of web interfaces to ensure mobile responsiveness and cross-browser compatibility.",
    "Dynamic Content Management: Coordinate with creative teams to execute timely content updates in a fast-paced environment.",
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#4B3621]/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
    >
      <div onClick={onClose} className="fixed inset-0" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFFDD0] border border-[#4B3621]/25 p-6 md:p-8 max-h-[90vh] overflow-y-auto text-[#4B3621]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-6 top-6 p-1.5 text-[#4B3621]/70 hover:text-[#4B3621] border border-transparent hover:border-[#4B3621]/20 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col sm:flex-row items-start gap-5 pb-6 border-b border-[#4B3621]/15">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
            <img
              src="/du-universal.png"
              alt="Dewa United"
              className="w-full h-full object-contain bg-[#F7F3D8] p-2 border border-[#4B3621]/15"
            />
          </div>
          <div className="pt-0.5 pr-8">
            <span className="font-mono text-xs text-[#4C9A2A] uppercase tracking-wider font-semibold">
              Dewa United
            </span>
            <h2
              id="career-modal-title"
              className="text-2xl font-normal text-[#4B3621] leading-tight mt-1"
            >
              IT Web Developer
            </h2>
            <p className="text-[#4B3621]/75 font-mono text-sm mt-0.5">
              Full-time / Contract
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#4B3621]/15 bg-[#F7F3D8]/70">
          <div className="flex items-center gap-3 px-4 py-3.5 text-[#4B3621] text-sm font-mono border-b md:border-b-0 md:border-r border-[#4B3621]/15">
            <Calendar size={15} className="text-[#4C9A2A] flex-shrink-0" />
            <span>Dec 2025 - Present ({durationText})</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3.5 text-[#4B3621] text-sm font-mono">
            <MapPin size={15} className="text-[#4C9A2A] flex-shrink-0" />
            <span>South Tangerang, Banten</span>
          </div>
        </div>

        <div className="pt-6 space-y-4">
          <h3 className="text-[#4B3621] font-medium text-base flex items-center gap-2 pb-2 border-b border-[#4B3621]/15">
            <Briefcase size={16} className="text-[#4C9A2A]" />
            Core Responsibilities
          </h3>
          <div className="space-y-3">
            {responsibilities.map((item, index) => (
              <div key={index} className="flex gap-3 items-start">
                <CheckCircle2
                  className="text-[#4C9A2A] mt-0.5 flex-shrink-0"
                  size={16}
                />
                <p className="text-[#4B3621]/80 text-sm leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#4B3621]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-[#4B3621] text-[#FFFDD0] font-medium hover:bg-[#3A2919] transition-colors text-sm cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerModal;
