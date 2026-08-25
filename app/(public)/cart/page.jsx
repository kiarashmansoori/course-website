"use client";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/cartContext";
import axios from "axios";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  ArrowLeft,
  Signal,
  Clock,
  User,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaCartShopping } from "react-icons/fa6";
function Page() {
  const { refreshUser } = useAuth();
  const {
    cart,
    clearCart,
    cartCount,
    totalPrice,
    totalDiscountPrice,
    removeFromCart,
  } = useCart();
  const router = useRouter();
  async function checkouteHandler() {
    const courseIds = cart.map((course) => course._id);
    try {
      const { data } = await axios.post("/api/cart/checkout", courseIds);
      if (data.success) {
        toast.success("خرید با موفقیت انجام شد");
        refreshUser();
        clearCart();
      }
    } catch (error) {
      toast.error("خطایی در سرور رخ داده لطفا بعدا تلاش کنید");
      console.log(error);
    }
  }
  if (cart.length === 0) {
    return (
      <div className="bg-white h-screen flex flex-col items-center pt-30 gap-5 ">
        <span>
          <FaCartShopping className="text-stone-300 text-8xl lg:text-[150px]" />
        </span>
        <h1 className="lg:text-3xl text-xl font-[Vazir]">
          سبد خرید شما خالی است
        </h1>
        <p className="lg:text-xl text-md text-stone-500">
          هنوز دوره ای به سبد خرید اضافه نکرده اید.
        </p>
        <button
          onClick={() => router.push("/courses")}
          className="lg:text-xl bg-stone-700 px-6 py-2.5 lg:px-8 lg:py-4 text-stone-200 rounded-full"
        >
          مشاهده دوره ها
        </button>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full bg-slate-50 px-4 py-10 sm:px-8 lg:px-16"
    >
      {/* Header */}
      <div className="mx-auto mb-8 max-w-6xl">
        <h1 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
          سبد خرید
        </h1>

        <p className="mt-2 text-sm text-slate-500 lg:text-base">
          دوره‌های انتخابی خود را در اینجا مشاهده و مدیریت کنید.
        </p>

        <div className="mt-6 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <span />

          <div className="flex items-center gap-2 text-sm text-slate-500 lg:text-base">
            <span>
              تعداد دوره‌ها:
              <span className="font-semibold text-indigo-600">{cartCount}</span>
            </span>

            <ShoppingBag className="h-5 w-5 text-indigo-500" />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Cart */}
        <section className="order-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm lg:order-1">
          <div>
            {cart.map((course) => (
              <CourseItem
                course={course}
                key={course._id}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-indigo-50 px-5 py-4 text-center text-sm font-medium text-indigo-700">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            با خرید این دوره‌ها به تمامی محتوای آن‌ها دسترسی دائمی خواهید داشت.
          </div>
        </section>

        {/* Summary */}

        <aside className="order-1 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:sticky lg:top-6 lg:order-2 h-fit">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
              <ShoppingBag className="h-5 w-5 text-indigo-600" />
            </div>

            <h2 className="text-lg font-bold">خلاصه سفارش</h2>
          </div>

          <dl className="space-y-5">
            <div className="flex items-center justify-between">
              <dd className="font-semibold">
                {totalPrice.toLocaleString("fa-IR")} تومان
              </dd>

              <dt className="text-slate-500">جمع قیمت دوره‌ها</dt>
            </div>

            {totalDiscountPrice > 0 && (
              <div className="flex items-center justify-between">
                <dd className="font-semibold text-emerald-600">
                  −{totalDiscountPrice.toLocaleString("fa-IR")} تومان
                </dd>

                <dt className="text-slate-500">تخفیف</dt>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-dashed pt-4">
              <dd className="text-xl font-extrabold">
                {totalDiscountPrice > 0
                  ? (totalPrice - totalDiscountPrice).toLocaleString("fa-IR")
                  : totalPrice.toLocaleString("fa-IR")}{" "}
                تومان
              </dd>

              <dt className="font-semibold">هزینه کل</dt>
            </div>
          </dl>

          <button
            onClick={() => checkouteHandler()}
            className="mt-6 w-full rounded-xl bg-indigo-600 py-4 text-base font-bold text-white transition hover:bg-indigo-700"
          >
            <div className="flex items-center justify-center gap-2">
              <ArrowLeft className="h-5 w-5" />
              تسویه حساب
            </div>
          </button>

          <button
            onClick={() => clearCart()}
            className="mt-4 flex w-full items-center justify-center gap-2 text-slate-400 transition hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" />
            پاک کردن همه
          </button>
        </aside>
      </div>
    </div>
  );
}
function CourseItem({ course, removeFromCart }) {
  const calculateTotalDuration = (chapters) => {
    let totalSecends = 0;
    chapters.map((chapters) =>
      chapters.lesson.map((lesson) => {
        if (!lesson.duration) return;
        const parts = lesson.duration.trim().split(":");
        let secend = 0;

        const min = parseInt(parts[0] || 0);
        const sec = parseInt(parts[1] || 0);
        secend = min * 60 + sec;
        totalSecends += secend;
      }),
    );

    const hour = Math.floor(totalSecends / 3600);
    const min = Math.floor((totalSecends % 3600) / 60);
    const secs = totalSecends % 60;

    if (hour > 0) {
      return `${hour} ساعت و ${min} دقیقه`;
    } else if (min > 0) {
      return `${min} دقیقه  ${secs > 0 ? `و ${secs}  ثانیه` : ""}`;
    } else {
      return `${secs} ثانیه`;
    }
  };

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-slate-100 py-5 sm:flex-row sm:items-center">
        {/* image */}

        <div className="relative h-52 w-full overflow-hidden rounded-xl sm:h-24 sm:w-40 shrink-0">
          <Image
            loading="eager"
            src={course.thumbnail}
            alt="course"
            fill
            className="object-cover"
          />
        </div>

        {/* content */}

        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-900 lg:text-xl">
            {course.title}
          </h3>

          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:gap-x-5">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              مدرس: کیارش منصوری
            </span>

            <span className="flex items-center gap-1">
              <Signal className="h-4 w-4" />
              {course.level === "beginner"
                ? "مبتدی"
                : course.level === "intermediate"
                  ? "متوسط"
                  : "پیشرفته"}
            </span>

            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {calculateTotalDuration(course.chapters)}
            </span>
          </div>

          {/* mobile actions */}

          <div className="mt-5 flex items-center justify-between sm:hidden">
            <div className="text-right">
              {course.discountPrice ? (
                <>
                  <p className="text-lg font-bold text-slate-900">
                    {Number(course.discountPrice).toLocaleString("fa-IR")}
                  </p>
                  <del className="text-md font-bold text-slate-500">
                    {course.price.toLocaleString("fa-IR")}
                  </del>
                </>
              ) : (
                <p className="text-lg font-bold text-slate-900">
                  {course.price.toLocaleString("fa-IR")}
                </p>
              )}

              <p className="text-xs text-slate-400">تومان</p>
            </div>

            <button
              onClick={() => removeFromCart(course._id)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-red-50 hover:text-red-500"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* desktop actions */}

        <div className="hidden items-center gap-4 sm:flex">
          <div className="w-32 text-right">
            {course.discountPrice ? (
              <>
                <p className="text-lg font-bold text-slate-900">
                  {Number(course.discountPrice).toLocaleString("fa-IR")}
                </p>
                <del className="text-md font-bold text-slate-500">
                  {course.price.toLocaleString("fa-IR")}
                </del>
              </>
            ) : (
              <p className="text-lg font-bold text-slate-900">
                {course.price.toLocaleString("fa-IR")}
              </p>
            )}

            <p className="text-sm text-slate-400">تومان</p>
          </div>

          <button
            onClick={() => removeFromCart(course._id)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </>
  );
}
export default Page;
