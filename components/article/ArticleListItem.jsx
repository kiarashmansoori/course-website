import React from "react";
import { ChevronLeft } from "lucide-react";
import CategoryBadge from "./CategoryBadge";
import ArticleIconTile from "./ArticleIconTile";
import ArticleMeta from "./ArticleMeta";

export default function ArticleListItem({ article }) {
  const { icon, tone, category, title, description, readTime, views } = article;

  return (
    <article className="group flex cursor-pointer items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:-translate-y-0.5 hover:shadow-md sm:gap-5 sm:p-5">
      <ArticleIconTile icon={icon} tone={tone} />

      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <CategoryBadge label={category} tone={tone} />
        </div>

        <h3 className="truncate text-sm font-bold text-slate-900 sm:text-base">
          {title}
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-slate-500 sm:text-sm">
          {description}
        </p>

        <ArticleMeta readTime={readTime} views={views} className="mt-2.5" />
      </div>

      <ChevronLeft
        className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:-translate-x-0.5 group-hover:text-purple-600"
      />
    </article>
  );
}
