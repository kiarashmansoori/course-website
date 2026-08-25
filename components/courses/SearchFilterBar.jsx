"use client";

import { useState } from "react";
import {
  FiSearch,
  FiBriefcase,
  FiTrendingUp,
  FiPenTool,
  FiCode,
} from "react-icons/fi";

const categories = [
  { label: "کسب و کار", icon: FiBriefcase, category: "Business" },
  { label: "بازاریابی", icon: FiTrendingUp, category: "Marketing" },
  { label: "طراحی", icon: FiPenTool, category: "Design" },
  { label: "برنامه نویسی", icon: FiCode, category: "Programming" },
];

export default function SearchFilterBar({
  search,
  setSearch,
  setCategory,
  setPrice,
}) {
  const [activeCategory, setActiveCategory] = useState("");
  const handleCategory = (category) => {
    setActiveCategory(category);
    setCategory(category);
  };

  return (
    <div dir="rtl" className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <FiSearch className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            value={search ?? ""}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="جستجو در دوره ها..."
            className="w-full rounded-xl border border-neutral-200 py-3 pr-11 pl-4 text-sm outline-none placeholder:text-neutral-400"
          />
        </div>
        <button
          onClick={() => {
            setSearch("");
            setCategory("");
            setActiveCategory("");
            setPrice(6000000);
          }}
          className="hidden cursor-pointer shrink-0 items-center justify-center rounded-xl bg-neutral-900 px-6 py-3 text-sm font-medium text-white sm:flex"
        >
          همه دوره‌ها
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map(({ label, icon: Icon, category }) => (
            <button
              onClick={() => handleCategory(category)}
              key={label}
              className={`flex cursor-pointer shrink-0 items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm whitespace-nowrap transition ${
                activeCategory === category
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {label}
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
