"use client";

import { FiPlay, FiMic } from "react-icons/fi";

export default function FeaturedEpisode() {
  return (
    <div
      dir="rtl"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-indigo-600 via-purple-600 to-indigo-700 p-5 sm:p-7 md:p-8"
    >
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-fuchsia-400/20 blur-2xl" />

      <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <span className="inline-block rounded-lg bg-white/15 px-3 py-1 text-xs lg:text-sm font-medium text-white backdrop-blur-sm">
            اپیزود ویژه
          </span>

          <h3 className="mt-3 text-base lg:text-2xl font-bold text-white sm:text-lg">
            مسیر شدن به یک برنامه‌نویس حرفه‌ای
          </h3>

          <p className="mt-1.5 text-xs lg:text-sm leading-6 text-indigo-100 sm:text-sm">
            گفتگو با کیارش منصوری درباره تجربه‌ها و مسیر یادگیری برنامه‌نویسی از
            صفر
          </p>

          <button className="mt-4 flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-indigo-700 shadow-sm transition hover:bg-indigo-50">
            <FiPlay className="h-3.5 w-3.5" />
            پخش اپیزود
          </button>
        </div>

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm sm:h-20 sm:w-20">
          <FiMic className="h-7 w-7 text-white sm:h-8 sm:w-8" />
        </div>
      </div>
    </div>
  );
}
