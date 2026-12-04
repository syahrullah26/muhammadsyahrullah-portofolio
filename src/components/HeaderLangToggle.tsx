"use client";

import { useLanguage } from "@/context/LanguageContext";

export const HeaderLangToggle = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex items-center gap-1 p-0.5 bg-[#F7F3D8] border border-[#4B362129] rounded-md">
      <button
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded font-mono text-xs font-bold transition-all ${
          language === "en"
            ? "bg-[#4C9A2A] text-[#FFFDD0]"
            : "text-[#4B3621B3] hover:text-[#4B3621]"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("id")}
        className={`px-2.5 py-1 rounded font-mono text-xs font-bold transition-all ${
          language === "id"
            ? "bg-[#4C9A2A] text-[#FFFDD0]"
            : "text-[#4B3621B3] hover:text-[#4B3621]"
        }`}
      >
        ID
      </button>
    </div>
  );
};
