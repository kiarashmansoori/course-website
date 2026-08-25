"use client";

import { useState } from "react";
import { FiShoppingCart, FiUser, FiFileText, FiMic, FiBookOpen, FiHome, FiMenu, FiX } from "react-icons/fi";

const links = [
  { label: "صفحه اصلی", icon: FiHome, href: "#" },
  { label: "دوره های آموزشی", icon: FiBookOpen, href: "#", active: true },
  { label: "پادکست", icon: FiMic, href: "#" },
  { label: "مقاله ها", icon: FiFileText, href: "#" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header dir="rtl" className="w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-sm font-bold text-white">
          K
        </div>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(({ label, icon: Icon, href, active }) => (
            <a
              key={label}
              href={href}
              className={`flex items-center gap-1.5 text-sm transition ${
                active ? "font-medium text-neutral-900" : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              {Icon && <Icon className="h-4 w-4" />}
              {label}
            </a>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-700">
            <FiShoppingCart className="h-4 w-4" />
            <span className="absolute -top-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-[10px] text-white">
              1
            </span>
          </button>
          <button className="hidden items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-800 sm:flex">
            <FiUser className="h-4 w-4" />
            ورود / ثبت نام
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 lg:hidden"
          >
            {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown nav */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-neutral-200 px-4 py-3 lg:hidden">
          {links.map(({ label, icon: Icon, href, active }) => (
            <a
              key={label}
              href={href}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm ${
                active ? "bg-neutral-100 font-medium text-neutral-900" : "text-neutral-600"
              }`}
            >
              {Icon && <Icon className="h-4 w-4" />}
              {label}
            </a>
          ))}
          <button className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white sm:hidden">
            <FiUser className="h-4 w-4" />
            ورود / ثبت نام
          </button>
        </nav>
      )}
    </header>
  );
}
