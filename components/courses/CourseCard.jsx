"use client";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/cartContext";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  FiHeart,
  FiStar,
  FiClock,
  FiShoppingCart,
  FiArrowLeft,
  FiUser,
} from "react-icons/fi";

export default function CourseCard({ course }) {
  const {
    thumbnail,
    badge = "پرفروش",
    slug,
    hours,
    title,
    shortDescription,
    rating,
    reviews,
    price,
  } = course;
  const { addTocart } = useCart();
  const { user } = useAuth();
  function addCourseHandler(course) {
    if (!user) {
      toast.error("لطفا ابتدا پر سایت ثبت نام / ورود کنید");
    } else {
      addTocart(course);
      toast.success("دوره به سبد خرید اضافه شد");
    }
  }

  return (
    <div
      dir="rtl"
      className="overflow-hidden rounded-2xl border border-neutral-200"
    >
      {/* Thumbnail */}
      <div className={`relative flex h-44 items-center justify-center`}>
        <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur">
          <FiHeart className="h-4 w-4" />
        </button>
        <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
          {badge}
        </span>

        <div className="h-full w-full relative">
          <Image src={thumbnail} fill className=" object-cover" alt={title} />
        </div>

        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-black/40 px-2.5 py-1 text-xs text-white backdrop-blur">
          <FiClock className="h-3.5 w-3.5" />
          {hours} ساعت
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="text-[15px] font-bold text-neutral-900">{title}</h3>
        <p className="mt-1.5 text-xs leading-6 text-neutral-500">
          {shortDescription.slice(0, 50)}...
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-neutral-600">
            <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-neutral-800">{rating}</span>
            <span className="text-neutral-400">({reviews})</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-600">
            120
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
              <FiUser className="h-3 w-3" />
            </span>
          </div>
        </div>

        <div className="mt-3 text-sm font-bold text-neutral-900">
          تومان {price.toLocaleString()}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => addCourseHandler(course)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white"
          >
            <FiShoppingCart className="h-4 w-4" />
          </button>
          <Link
            href={`/course/${slug}`}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-neutral-200 py-2.5 text-sm text-neutral-700"
          >
            مشاهده جزئیات
            <FiArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
