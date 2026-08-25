"use client";

import Link from "next/link";
import { FiChevronDown, FiRefreshCw, FiCompass } from "react-icons/fi";
import { IoArrowForwardSharp } from "react-icons/io5";

function FilterSelect({ label }) {
  return (
    <button className="flex w-full items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-600">
      {label}
      <FiChevronDown className="h-4 w-4 text-neutral-400" />
    </button>
  );
}

export default function FiltersSidebar({ price, setPrice }) {
  console.log(price);

  return (
    <aside dir="rtl" className="w-full shrink-0 lg:w-64">
      <div className="rounded-2xl border border-neutral-200 p-5">
        <h2 className="mb-5 text-sm font-bold text-neutral-900">فیلتر ها</h2>

        <div className="mb-5">
          <label className="mb-3 block text-sm text-neutral-700">
            محدوده قیمت
          </label>
          <input
            type="range"
            min={0}
            max={6000000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <div className="mt-2 text-xs text-neutral-400">
            تومان {price.toLocaleString("fa-IR")} - ۰ تومان
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <FilterSelect label="سطح دوره" />
          <FilterSelect label="مدت زمان" />
          <FilterSelect label="مدرس" />
        </div>

        <button
          onClick={() => {
            setPrice(6000000);
          }}
          className="mt-5 cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white"
        >
          <FiRefreshCw className="h-4 w-4" />
          پاک کردن فیلتر ها
        </button>
      </div>

      <div className="mt-5 rounded-2xl bg-indigo-50 p-5">
        <h3 className="text-sm font-bold text-neutral-900">
          مسیر یادگیری پیشنهاد شده
        </h3>
        <p className="mt-2 text-xs leading-6 text-neutral-500">
          دوره های مناسب برای شروع یادگیری برنامه نویسی
        </p>
        <div className="my-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-500">
          <FiCompass className="h-6 w-6" />
        </div>
        <Link href="/podcast" className="text-sm font-medium text-indigo-600">
          <IoArrowForwardSharp className=" inline" />
          <span>مشاهده مسیر </span>
        </Link>
      </div>
    </aside>
  );
}
