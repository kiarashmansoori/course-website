"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function CourseHero() {
  return (
    <section
      dir="rtl"
      className="w-full overflow-hidden border border-neutral-200 bg-white"
    >
      <div className="flex flex-col-reverse items-center gap-10 px-6 py-10 sm:px-10 md:flex-row md:gap-10 md:px-12 md:py-16">
        <div className="w-full flex-1 text-center md:text-right">
          <h1 className="mx-auto font-[Vazir] font-medium leading-[1.4] text-neutral-900 text-3xl md:mx-0 md:text-5xl">
            بهترین دوره‌های برنامه‌نویسی رو پیدا کن
          </h1>

          <p className="mx-auto mt-4 max-w-[480px] text-[14px] leading-[1.8] text-neutral-500 text-base md:text-xl md:mx-0">
            کامل‌ترین پلتفرم آموزش برنامه‌نویسی برای تقویت مهارت‌ها و رشد مسیر
            شغلی‌ت.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href="/courses
            "
            >
              <button className="flex items-center cursor-pointer gap-2 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800">
                شروع کن
                <FiArrowLeft className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full flex-1 aspect-[5/4] md:aspect-[5/3] overflow-hidden rounded-2xl bg-neutral-100">
          <div className="absolute right-4 top-4 z-10 h-16 w-16 rounded-full bg-indigo-100 sm:h-20 sm:w-20" />
          <Image
            src="/image/main.png"
            alt="برنامه‌نویس در حال کار با لپ‌تاپ"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="relative z-[5] object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  );
}
