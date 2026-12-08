import React from "react";

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  role?: string;
  duration?: string;
  metrics?: { label: string; value: string }[];
  tech: string[];
  image: string;
  link: string;
  github?: string;
  category: "Full-Stack" | "Frontend" | "Mobile";
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
}

export const ProjectsData = {
  en: [
    {
      id: 1,
      title: "Dewa United Store Redesign",
      description:
        "Complete e-commerce UI/UX redesign & performance overhaul for official merchandise store.",
      longDescription:
        "Led the end-to-end frontend transformation of the Dewa United official merchandise store, upgrading the user experience with lightning-fast page transitions, responsive layouts, and seamless checkout flows integrated with Laravel backend services.",
      role: "Lead Full-Stack Developer",
      duration: "3 Months",
      metrics: [
        { label: "Performance Score", value: "95+" },
        { label: "Conversion Lift", value: "+34%" },
        { label: "Load Time", value: "<1.2s" },
      ],
      tech: ["Nuxt.js", "Tailwind CSS", "Laravel", "Pinia"],
      image: "projects/du-store-redesign.png",
      link: "https://dewaunitedstore.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 2,
      title: "Project Manager Dashboard",
      description:
        "Enterprise-grade project tracking, resource allocation, and team performance analytics platform.",
      longDescription:
        "Engineered a robust internal management dashboard designed for tracking multi-department software deliverables, resource bandwidth, and real-time sprint progress with role-based access control.",
      role: " Full-Stack Developer",
      duration: "2 Months",
      metrics: [
        { label: "Efficiency Gain", value: "+45%" },
        { label: "Active Sprints", value: "12+" },
        { label: "Uptime", value: "99.9%" },
      ],
      tech: ["Vue.js", "TypeScript", "Laravel", "Tailwind CSS"],
      image: "projects/pms-dashboard.png",
      link: "https://github.com/syahrullah26/project-management-system",
      github: "https://github.com/syahrullah26/project-management-system",
      category: "Full-Stack" as const,
    },
    {
      id: 3,
      title: "Dewa United Overtime",
      description:
        "Automated attendance, shift management, and overtime approval workflow portal for staff.",
      longDescription:
        "Developed an internal enterprise web application streamlining employee overtime requests, managerial approvals, and automated monthly payroll calculation logs for Dewa United organization.",
      role: "Full-Stack Engineer",
      duration: "1.5 Months",
      metrics: [
        { label: "Processing Speed", value: "3x Faster" },
        { label: "Monthly Users", value: "150+" },
        { label: "Error Reduction", value: "99%" },
      ],
      tech: ["Nuxt.js", "MySQL", "Laravel", "REST API"],
      image: "projects/du-overtime.png",
      link: "https://github.com/syahrullah26/du-overtime",
      github: "https://github.com/syahrullah26/du-overtime",
      category: "Full-Stack" as const,
    },
    {
      id: 4,
      title: "MyGPM Financial Ledger",
      description:
        "Comprehensive sales, inventory, and ledger accounting system for PT. Gangsar Purnama Mandiri.",
      longDescription:
        "Built a high-precision cloud financial ledger and sales tracking system with real-time financial reporting, automated invoicing, and secure PostgreSQL database synchronization via Supabase.",
      role: "Lead Software Engineer",
      duration: "3 Months",
      metrics: [
        { label: "Daily Transactions", value: "500+" },
        { label: "Data Accuracy", value: "100%" },
        { label: "Time Saved", value: "15h/wk" },
      ],
      tech: ["Next.js", "PostgreSQL", "Supabase", "TypeScript"],
      image: "projects/mygpm.png",
      link: "https://mygpm.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 5,
      title: "ScanStock Mobile App",
      description:
        "Cross-platform mobile warehouse scanner app with lightning-fast barcode recognition.",
      longDescription:
        "Developed a cross-platform mobile inventory management application leveraging device camera for instant barcode scanning, offline-first local caching, and instant cloud stock synchronization.",
      role: "Mobile & Backend Developer",
      duration: "2 Months",
      metrics: [
        { label: "Scan Speed", value: "<0.5s" },
        { label: "Accuracy Rate", value: "99.8%" },
        { label: "Platform", value: "iOS & Android" },
      ],
      tech: ["Flutter", "Laravel", "MySQL", "Dart"],
      image: "projects/scanstock.png",
      link: "https://github.com/syahrullah26/ScanStock",
      github: "https://github.com/syahrullah26/ScanStock",
      category: "Mobile" as const,
    },
    {
      id: 6,
      title: "Dewa United Nutrition",
      description:
        "Personalized dietary planning and performance monitoring dashboard for professional athletes.",
      longDescription:
        "Created a dedicated health and nutrition portal enabling sports nutritionists to design customized meal plans, track daily caloric intake, and monitor physical biometric changes for professional athletes.",
      role: "Full-Stack Developer",
      duration: "2.5 Months",
      metrics: [
        { label: "Athletes Monitored", value: "80+" },
        { label: "Custom Plans", value: "300+" },
        { label: "Compliance Rate", value: "92%" },
      ],
      tech: ["Next.js", "Laravel", "MySQL", "Tailwind CSS"],
      image: "projects/du-nutrition.png",
      link: "https://nutrition.dewaunited.com/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 7,
      title: "Dewa United Loyalty Card",
      description:
        "Digital membership card web app with tier progression, rewards, and QR check-ins.",
      longDescription:
        "Designed and developed a progressive web application for store patrons to track loyalty points, redeem exclusive merchandise rewards, and display verified digital membership cards.",
      role: "Frontend & Web3/Auth Engineer",
      duration: "1 Month",
      metrics: [
        { label: "Active Members", value: "2,500+" },
        { label: "Rewards Claimed", value: "850+" },
        { label: "Retention Rate", value: "+40%" },
      ],
      tech: ["Next.js", "Shadcn UI", "Supabase", "PostgreSQL"],
      image: "projects/loyalty-card.png",
      link: "https://loyalty-dewaunited.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Frontend" as const,
    },
  ],
  id: [
    {
      id: 1,
      title: "Dewa United Store Redesign",
      description:
        "Redesign UI/UX e-commerce lengkap & optimalisasi performa untuk toko merchandise resmi.",
      longDescription:
        "Memimpin transformasi frontend end-to-end untuk toko merchandise resmi Dewa United, meningkatkan pengalaman pengguna dengan transisi halaman secepat kilat, tata letak responsif, dan alur checkout yang mulus terintegrasi dengan backend Laravel.",
      role: "Lead Full-Stack Developer",
      duration: "3 Bulan",
      metrics: [
        { label: "Skor Performa", value: "95+" },
        { label: "Kenaikan Konversi", value: "+34%" },
        { label: "Waktu Muat", value: "<1.2dtk" },
      ],
      tech: ["Nuxt.js", "Tailwind CSS", "Laravel", "Pinia"],
      image: "projects/du-store-redesign.png",
      link: "https://dewaunitedstore.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 2,
      title: "Project Manager Dashboard",
      description:
        "Platform pelacakan proyek tingkat enterprise, alokasi sumber daya, dan analitik performa tim.",
      longDescription:
        "Mengembangkan dashboard manajemen internal yang tangguh untuk melacak deliverable software lintas departemen, kapasitas sumber daya, dan progress sprint secara real-time dengan kontrol akses berbasis peran.",
      role: "Full-Stack Developer",
      duration: "2 Bulan",
      metrics: [
        { label: "Peningkatan Efisiensi", value: "+45%" },
        { label: "Sprint Aktif", value: "12+" },
        { label: "Uptime", value: "99.9%" },
      ],
      tech: ["Vue.js", "TypeScript", "Laravel", "Tailwind CSS"],
      image: "projects/pms-dashboard.png",
      link: "https://github.com/syahrullah26/project-management-system",
      github: "https://github.com/syahrullah26/project-management-system",
      category: "Full-Stack" as const,
    },
    {
      id: 3,
      title: "Dewa United Overtime",
      description:
        "Portal absensi otomatis, manajemen shift, dan alur persetujuan lembur untuk staf.",
      longDescription:
        "Mengembangkan aplikasi web internal enterprise yang menyederhanakan pengajuan lembur karyawan, persetujuan manajerial, dan pencatatan kalkulasi gaji bulanan otomatis untuk organisasi Dewa United.",
      role: "Full-Stack Engineer",
      duration: "1.5 Bulan",
      metrics: [
        { label: "Kecepatan Proses", value: "3x Lebih Cepat" },
        { label: "Pengguna Bulanan", value: "150+" },
        { label: "Pengurangan Error", value: "99%" },
      ],
      tech: ["Nuxt.js", "MySQL", "Laravel", "REST API"],
      image: "projects/du-overtime.png",
      link: "https://github.com/syahrullah26/du-overtime",
      github: "https://github.com/syahrullah26/du-overtime",
      category: "Full-Stack" as const,
    },
    {
      id: 4,
      title: "MyGPM Financial Ledger",
      description:
        "Sistem akuntansi buku besar, penjualan, dan inventaris komprehensif untuk PT. Gangsar Purnama Mandiri.",
      longDescription:
        "Membangun sistem buku besar keuangan cloud dan pelacakan penjualan berpresisi tinggi dengan laporan keuangan real-time, pembuatan faktur otomatis, dan sinkronisasi database PostgreSQL yang aman via Supabase.",
      role: "Lead Software Engineer",
      duration: "3 Bulan",
      metrics: [
        { label: "Transaksi Harian", value: "500+" },
        { label: "Akurasi Data", value: "100%" },
        { label: "Waktu Dihemat", value: "15 jam/minggu" },
      ],
      tech: ["Next.js", "PostgreSQL", "Supabase", "TypeScript"],
      image: "projects/mygpm.png",
      link: "https://mygpm.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 5,
      title: "ScanStock Mobile App",
      description:
        "Aplikasi mobile scanner gudang lintas platform dengan pengenalan barcode super cepat.",
      longDescription:
        "Mengembangkan aplikasi manajemen inventaris mobile lintas platform yang memanfaatkan kamera perangkat untuk pemindaian barcode instan, caching lokal offline-first, dan sinkronisasi stok cloud instan.",
      role: "Mobile & Backend Developer",
      duration: "2 Bulan",
      metrics: [
        { label: "Kecepatan Scan", value: "<0.5dtk" },
        { label: "Tingkat Akurasi", value: "99.8%" },
        { label: "Platform", value: "iOS & Android" },
      ],
      tech: ["Flutter", "Laravel", "MySQL", "Dart"],
      image: "projects/scanstock.png",
      link: "https://github.com/syahrullah26/ScanStock",
      github: "https://github.com/syahrullah26/ScanStock",
      category: "Mobile" as const,
    },
    {
      id: 6,
      title: "Dewa United Nutrition",
      description:
        "Dashboard perencanaan diet personal dan pemantauan performa untuk atlet profesional.",
      longDescription:
        "Membuat portal kesehatan dan nutrisi khusus yang memungkinkan ahli gizi olahraga merancang rencana makan yang disesuaikan, melacak asupan kalori harian, dan memantau perubahan biometrik fisik atlet profesional.",
      role: "Full-Stack Developer",
      duration: "2.5 Bulan",
      metrics: [
        { label: "Atlet Dipantau", value: "80+" },
        { label: "Rencana Kustom", value: "300+" },
        { label: "Tingkat Kepatuhan", value: "92%" },
      ],
      tech: ["Next.js", "Laravel", "MySQL", "Tailwind CSS"],
      image: "projects/du-nutrition.png",
      link: "https://nutrition.dewaunited.com/",
      github: "https://github.com/syahrullah26",
      category: "Full-Stack" as const,
    },
    {
      id: 7,
      title: "Dewa United Loyalty Card",
      description:
        "Web app kartu member digital dengan progres tier, reward, dan check-in QR.",
      longDescription:
        "Merancang dan mengembangkan aplikasi web progresif bagi pelanggan toko untuk melacak poin loyalitas, menukar reward merchandise eksklusif, dan menampilkan kartu member digital terverifikasi.",
      role: "Frontend & Web3/Auth Engineer",
      duration: "1 Bulan",
      metrics: [
        { label: "Member Aktif", value: "2,500+" },
        { label: "Reward Diklaim", value: "850+" },
        { label: "Tingkat Retensi", value: "+40%" },
      ],
      tech: ["Next.js", "Shadcn UI", "Supabase", "PostgreSQL"],
      image: "projects/loyalty-card.png",
      link: "https://loyalty-dewaunited.vercel.app/",
      github: "https://github.com/syahrullah26",
      category: "Frontend" as const,
    },
  ],
};

export const skills: Skill[] = [
  {
    name: "React",
    icon: (
      <svg
        viewBox="-11.5 -10.232 23 20.463"
        fill="none"
        className="w-6 h-6 fill-[#61DAFB]"
      >
        <circle r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 180 180" fill="none" className="w-6 h-6 fill-current">
        <circle cx="90" cy="90" r="90" fill="black" />
        <path
          d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
          fill="white"
        />
        <rect x="115" y="54" width="12" height="72" fill="white" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="#3178C6" className="w-6 h-6">
        <path d="M0 0h24v24H0V0zm22.434 19.98c-.144-1.045-1.002-1.74-2.508-2.016-1.5-.275-1.92-.611-1.92-1.127 0-.444.33-.78 1.056-.78.72 0 1.152.264 1.416.792h2.244c-.264-1.572-1.524-2.58-3.48-2.58-2.112 0-3.516 1.152-3.516 2.82 0 1.62 1.056 2.472 3.192 2.892 1.62.312 1.944.756 1.944 1.224 0 .588-.6 1.032-1.512 1.032-.984 0-1.632-.42-1.932-1.224h-2.376c.324 1.968 1.764 3.06 4.152 3.06 2.508 0 3.972-1.176 3.972-3.084zM10.2 12h-2.4V22h2.4V12z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="#06B6D4" className="w-6 h-6">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.201 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.537 6.182 15.176 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.712 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.537 13.382 9.176 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: "Laravel",
    icon: (
      <svg viewBox="0 0 24 24" fill="#FF2D20" className="w-6 h-6">
        <path d="M14.348 14.851c0 .469-.381.85-.851.85h-3.402a.85.85 0 0 1-.85-.85V10.6c0-.469.381-.851.85-.851h3.402c.47 0 .851.382.851.851v4.251zM16.475 7.18l-5.102-2.946a.843.843 0 0 0-.85 0L5.42 7.18a.851.851 0 0 0-.425.736v5.892c0 .307.164.59.425.737l5.102 2.945c.132.076.279.114.425.114.147 0 .293-.038.425-.114l5.102-2.945c.261-.147.426-.43.426-.737V7.916a.851.851 0 0 0-.426-.736zm-5.527-1.47l4.252 2.454v4.908l-4.252 2.455-4.251-2.455V8.164l4.251-2.454z" />
      </svg>
    ),
  },
  {
    name: "React Native",
    icon: (
      <svg
        viewBox="-11.5 -10.232 23 20.463"
        fill="none"
        className="w-6 h-6 fill-[#00D8FF]"
      >
        <circle r="2.05" fill="#00D8FF" />
        <g stroke="#00D8FF" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: "Vue.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path
          d="M12 4.354l-2.618 4.534H6.764L12 17.646l5.236-8.758h-2.618L12 4.354z"
          fill="#41B883"
        />
        <path
          d="M12 4.354l-1.309 2.267H9.382L12 10.838l2.618-4.217h-1.309L12 4.354z"
          fill="#35495E"
        />
      </svg>
    ),
  },
  {
    name: "Nuxt.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 4L3 19.5h18L12 4zm0 6l5 8.5H7l5-8.5z" fill="#00DC82" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="#F7DF1E" className="w-6 h-6">
        <path d="M0 0h24v24H0V0zm19.98 19.98c-.144-1.045-1.002-1.74-2.508-2.016-1.5-.275-1.92-.611-1.92-1.127 0-.444.33-.78 1.056-.78.72 0 1.152.264 1.416.792h2.244c-.264-1.572-1.524-2.58-3.48-2.58-2.112 0-3.516 1.152-3.516 2.82 0 1.62 1.056 2.472 3.192 2.892 1.62.312 1.944.756 1.944 1.224 0 .588-.6 1.032-1.512 1.032-.984 0-1.632-.42-1.932-1.224h-2.376c.324 1.968 1.764 3.06 4.152 3.06 2.508 0 3.972-1.176 3.972-3.084zM12 12h-2.4v10H12V12z" />
      </svg>
    ),
  },
  {
    name: "MySQL",
    icon: (
      <svg viewBox="0 0 24 24" fill="#4479A1" className="w-6 h-6">
        <path d="M18.42 14.58c0 2.412-2.52 4.368-5.628 4.368-3.108 0-5.628-1.956-5.628-4.368s2.52-4.368 5.628-4.368 5.628 1.956 5.628 4.368zm-5.628-3.36c-2.34 0-4.236 1.416-4.236 3.168s1.896 3.168 4.236 3.168 4.236-1.416 4.236-3.168-1.896-3.168-4.236-3.168z" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" fill="#F05032" className="w-6 h-6">
        <path d="M23.546 10.93L13.067.452a1.503 1.503 0 0 0-2.128 0L8.711 2.68l3.372 3.371a3.016 3.016 0 0 1 4.596 3.753l3.167 3.167a3.017 3.017 0 0 1 3.7 4.959c-.063.063-.129.124-.197.182l.003.003-3.17-3.17a3.016 3.016 0 0 1-3.753-4.596l-3.167-3.167a3.017 3.017 0 0 1-4.909 3.753l-3.372-3.371L.452 10.93a1.501 1.501 0 0 0 0 2.128l10.478 10.478a1.502 1.502 0 0 0 2.128 0l10.488-10.488a1.503 1.503 0 0 0 0-2.118z" />
      </svg>
    ),
  },
];
