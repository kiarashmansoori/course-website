import React from "react";
import { Star, ChevronLeft, Code2 } from "lucide-react";
import CategoryBadge from "./CategoryBadge";

export default function FeaturedArticle({ article }) {
  const { category, title, description, author, readTime } = article;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
      {/* Cover */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-slate-900 sm:aspect-[16/9] lg:aspect-[4/3]">
        <CategoryBadge
          label="ویژه"
          tone="featured"
          icon={Star}
          className="absolute right-4 top-4 z-10"
        />
        {/* Decorative mock "code editor" scene, standing in for the cover photo */}
        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90">
          <div className="w-full max-w-xs rounded-xl bg-slate-950/80 p-4 shadow-2xl ring-1 ring-white/10">
            <div className="mb-3 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>
            <div className="space-y-2">
              <div className="h-2 w-3/4 rounded bg-purple-400/60" />
              <div className="h-2 w-1/2 rounded bg-fuchsia-400/50" />
              <div className="h-2 w-5/6 rounded bg-slate-500/50" />
              <div className="h-2 w-2/3 rounded bg-purple-300/40" />
            </div>
          </div>
        </div>
        <Code2 className="absolute bottom-4 left-4 h-8 w-8 text-white/20" strokeWidth={1.5} />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <CategoryBadge label={category} tone="frontend" className="w-fit" />

        <h2 className="text-xl font-extrabold leading-8 text-slate-900 sm:text-2xl">
          {title}
        </h2>

        <p className="text-sm leading-7 text-slate-500 sm:text-base">{description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-700">
              {author.name.charAt(0)}
            </div>
            <div className="text-xs text-slate-500">
              <p className="font-semibold text-slate-700">{author.name}</p>
              <p>{readTime} دقیقه مطالعه</p>
            </div>
          </div>

          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-purple-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-purple-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
          >
            ادامه مطلب
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
