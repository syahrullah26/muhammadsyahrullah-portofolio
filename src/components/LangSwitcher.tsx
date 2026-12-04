"use client";

import { useLanguage } from "@/context/LanguageContext";

export const LangSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="fixed bottom-6 right-6 flex gap-1 p-1 bg-[#FFFDD0] border border-[#4B362129] rounded-full z-[999] shadow-md">
      <button
        onClick={() => setLanguage("en")}
        className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-all ${
          language === "en"
            ? "bg-[#4C9A2A] text-[#FFFDD0]"
            : "text-[#4B3621B3] hover:text-[#4B3621]"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("id")}
        className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-all ${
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
