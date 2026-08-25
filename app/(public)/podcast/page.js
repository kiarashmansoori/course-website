"use client";

import EpisodeRow from "@/components/podcast/EpisodeRow";
import FeaturedEpisode from "@/components/podcast/FeaturedEpisode";

const episodes = [
  {
    title: "چطور اولین پروژه واقعی خودمون رو بسازیم",
    episodeNumber: 24,
    time: "هفته پیش",
    duration: "۳۸:۱۰",
  },
  {
    title: "تفاوت React و Vue در پروژه‌های واقعی",
    episodeNumber: 23,
    time: "دو هفته پیش",
    duration: "۲۹:۴۵",
  },
  {
    title: "مصاحبه استخدامی برنامه‌نویسی چطور می‌گذره",
    episodeNumber: 22,
    time: "سه هفته پیش",
    duration: "۵۲:۰۰",
  },
  {
    title: "شروع فریلنسری برای برنامه‌نویسان تازه‌کار",
    episodeNumber: 21,
    time: "یک ماه پیش",
    duration: "۴۱:۳۰",
  },
];

export default function Page() {
  return (
    <section dir="rtl" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-4">
      <FeaturedEpisode />

      <div className="mt-6 flex items-center justify-between sm:mt-8">
        <h2 className="text-sm lg:text-xl font-bold text-neutral-900 sm:text-base">
          همه اپیزودها
        </h2>
        <span className="text-xs text-neutral-400 sm:text-sm">۲۴ اپیزود</span>
      </div>

      <div className="mt-3 flex flex-col gap-2.5 sm:mt-4">
        {episodes.map((ep) => (
          <EpisodeRow key={ep.episodeNumber} {...ep} />
        ))}
      </div>
    </section>
  );
}
