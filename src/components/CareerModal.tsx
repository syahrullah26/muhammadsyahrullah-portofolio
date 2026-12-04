"use client";

import React, { useMemo } from "react";
import { AnimatePresence } from "framer-motion";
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
      return `${y} yr ${m > 0 ? `${m} mo` : ""}`;
    }
    return `${months} mo`;
  }, []);

  const responsibilities = [
    "Full-Stack Engineering: Architect and develop dynamic web features using Vue.js, Nuxt.js, React Native, Next.js, and Laravel.",
    "System Maintenance & Stability: Ensure 24/7 website availability by performing regular system audits and security patches.",
    "Database Architecture: Optimize and manage MySQL databases, ensuring data integrity and efficient query execution.",
    "UI/UX Optimization: Continuous refinement of web interfaces to ensure mobile responsiveness and cross-browser compatibility.",
    "Dynamic Content Management: Coordinate with creative teams to execute timely content updates in a fast-paced environment.",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#4B3621]/60 backdrop-blur-sm z-[99]"
          />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-[#FFFDD0] border border-[#4B362129] rounded-3xl p-6 md:p-8 z-[100] shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-[#4B3621B3] hover:text-[#4B3621] transition-colors z-10"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                <img
                  src="/du-universal.png"
                  alt="Dewa United"
                  className="w-full h-full object-contain rounded-2xl bg-[#F7F3D8] p-2 border border-[#4B36211A]"
                />
              </div>
              <div className="pt-1">
                <span className="font-mono text-xs text-[#4C9A2A] uppercase tracking-wider font-bold">
                  Dewa United
                </span>
                <h2 className="text-2xl font-normal text-[#4B3621] leading-tight mt-1">
                  IT Web Developer
                </h2>
                <p className="text-[#4B3621B3] font-mono text-sm mt-0.5">
                  Full-time / Contract
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-[#F7F3D8] p-4 rounded-2xl border border-[#4B36211A]">
              <div className="flex items-center gap-3 text-[#4B3621] text-sm font-mono">
                <div className="p-2 bg-[#FFFDD0] rounded-lg border border-[#4B36211A]">
                  <Calendar size={16} className="text-[#4C9A2A]" />
                </div>
                <span>Dec 2025 - Present ({durationText})</span>
              </div>
              <div className="flex items-center gap-3 text-[#4B3621] text-sm font-mono">
                <div className="p-2 bg-[#FFFDD0] rounded-lg border border-[#4B36211A]">
                  <MapPin size={16} className="text-[#4C9A2A]" />
                </div>
                <span>South Tangerang, Banten</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[#4B3621] font-medium text-lg flex items-center gap-2 border-b border-[#4B36211A] pb-3">
                <Briefcase size={18} className="text-[#4C9A2A]" />
                Core Responsibilities
              </h3>
              <div className="space-y-3">
                {responsibilities.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3 items-start"
                  >
                    <CheckCircle2
                      className="text-[#4C9A2A] mt-1 flex-shrink-0"
                      size={16}
                    />
                    <p className="text-[#4B3621B3] text-sm leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#4B36211A] flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#4B3621] text-[#FFFDD0] font-medium rounded-lg hover:bg-[#3A2919] transition-all text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CareerModal;
