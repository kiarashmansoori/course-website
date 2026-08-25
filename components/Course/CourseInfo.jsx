"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  PiClockBold,
  PiStudentBold,
  PiChatsCircleBold,
  PiCheckCircleBold,
  PiShoppingCartBold,
  PiHeartBold,
  PiPlayCircleBold,
  PiCodeBold,
  PiGlobeBold,
  PiCalendarBold,
  PiChartBarBold,
} from "react-icons/pi";
import { IoStar } from "react-icons/io5";
import { useState } from "react";
import CourseDescription from "./FullDescription";
import Chapters from "./Chapters";
import { useCart } from "@/context/cartContext";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
function CourseInfo({ course, totalDuration }) {
  function getDiscountPercent(discunt, price) {
    return Math.round(((price - discunt) / price) * 100);
  }

  const { cart, addTocart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const isFree = false;
  const hasPurcheased =
    user &&
    user.purchasedClothes?.some(
      (purchasedClothes) => purchasedClothes === course._id,
    );
  const isCourseInCard = cart.some((items) => items._id === course._id);
  function addCourseHandler(course) {
    if (!user) {
      toast.error("لطفا ابتدا پر سایت ثبت نام / ورود کنید");
    } else {
      addTocart(course);
      toast.success("دوره به سبد خرید اضافه شد");
    }
  }
  return (
    <section>
      <div className="px-4 pt-4 lg:mx-auto lg:max-w-7xl lg:px-8 lg:pt-8 lg:grid lg:grid-cols-5 lg:gap-8 lg:items-start">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 text-sm text-stone-500 mb-4 overflow-x-auto whitespace-nowrap">
            <span>خانه</span>
            <span>/</span>
            <span>دوره‌ها</span>
            <span>/</span>
            <span>برنامه‌نویسی</span>
            <span>/</span>
            <span className="text-black font-medium">{course.title}</span>
          </div>

          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="absolute inset-0 scale-150 blur-3xl"
              style={{
                backgroundImage: `url(${course.thumbnail})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="absolute inset-0 bg-black/55" />

            <div className="relative p-5 md:p-8 lg:p-10">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-violet-600 px-3 py-1 text-xs text-white">
                  برنامه‌نویسی
                </span>

                <button className="rounded-full bg-white/10 p-2 backdrop-blur">
                  <PiHeartBold className="text-white" size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 items-center gap-2 md:gap-6 lg:gap-10">
                <div>
                  <h1 className="text-3xl font-black leading-tight text-white md:text-4xl lg:text-5xl">
                    آموزش کامل
                    <br />
                    <span className="bg-gradient-to-r from-white to-stone-300 bg-clip-text text-transparent">
                      {course.slug}
                    </span>
                  </h1>

                  <p className="mt-3 text-sm leading-7 text-stone-300 md:text-base lg:mt-4">
                    از صفر تا ساخت پروژه‌های واقعی
                  </p>

                  <div className="mt-4 flex gap-2 md:mt-6">
                    <div className="flex items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-white backdrop-blur md:px-4 md:py-3">
                      <PiPlayCircleBold size={18} />
                      <span className="text-sm md:text-base">
                        {course.lessonCount} جلسه
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-square">
                  <Image
                    src={course.thumbnail}
                    alt="React"
                    fill
                    className="object-contain drop-shadow-[0_0_35px_rgba(34,211,238,0.55)]"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 40vw, 50vw"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* title + rating */}
          <div className="mt-6 lg:mt-8">
            <h2 className="text-3xl font-black md:text-4xl">{course.title}</h2>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <IoStar className="text-yellow-400" size={18} />
                <IoStar className="text-yellow-400" size={18} />
                <IoStar className="text-yellow-400" size={18} />
                <IoStar className="text-yellow-400" size={18} />
                <IoStar className="text-yellow-400" size={18} />
                <span className="mr-1 text-sm text-stone-600">(225 نظر)</span>
              </div>

              <div className="text-lg font-bold">4.8</div>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm text-stone-600">
              <PiStudentBold size={18} />
              <span>۱,۲۵۰ دانشجو</span>
            </div>

            <CourseDescription course={course} />
          </div>

          {/* info card - در موبایل و تبلت همین‌جا، در دسکتاپ مخفی و منتقل به سایدبار */}
          <div className="mt-6 rounded-3xl border bg-white p-4 shadow-sm md:p-6 lg:hidden">
            <InfoCardRows totalDuration={totalDuration} course={course} />
          </div>
        </div>

        <div className="hidden lg:col-span-2 lg:block lg:sticky lg:top-24 lg:space-y-6">
          <div className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-lg shadow-violet-100/50">
            <div className="relative overflow-hidden p-6 text-center">
              <div
                className="absolute inset-0 scale-150 blur-3xl"
                style={{
                  backgroundImage: `url(${course.thumbnail})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-black/60" />

              <div className="relative">
                {course.discountPrice && (
                  <span className="absolute -top-1 right-0 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                    {getDiscountPercent(course.price, course.discountPrice)} %
                  </span>
                )}

                {!course.isFree ? (
                  course.discountPrice ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-base text-stone-300 line-through">
                        {course.price.toLocaleString("fa-IR")} تومان
                      </span>
                      <span className="text-3xl font-black text-white">
                        {Number(course.discountPrice).toLocaleString("fa-IR")}
                        <span className="mr-1 text-sm font-normal text-stone-300">
                          تومان
                        </span>
                      </span>
                    </div>
                  ) : (
                    <span className="text-3xl font-black text-white">
                      {course.price.toLocaleString("fa-IR")}
                      <span className="mr-1 text-sm font-normal text-stone-300">
                        تومان
                      </span>
                    </span>
                  )
                ) : (
                  <span className="text-2xl font-black text-green-400">
                    رایگان
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              {hasPurcheased ? (
                <div className="rounded-md border border-green-600 bg-green-100 flex justify-between items-center h-15">
                  <div className="text-green-600 flex gap-1.5 items-center mr-1">
                    <PiCheckCircleBold className="text-green-600" size={25} />
                    <span>شما در این دوره ثبت نام کرده اید</span>
                  </div>
                  <div>
                    <button className="bg-green-600 px-2 ml-1 py-1 text-stone-50 rounded-2xl">
                      شروع یادگیری
                    </button>
                  </div>
                </div>
              ) : (
                <Button
                  onClick={() => addCourseHandler(course)}
                  disabled={isCourseInCard}
                  className="h-14 disabled:bg-gray-800 w-full rounded-2xl text-base font-bold shadow-md shadow-violet-200"
                >
                  <PiShoppingCartBold size={22} />
                  <span>
                    {loading
                      ? "درحال پردازش.."
                      : isFree
                        ? "ثبت نام رایگان دوره"
                        : isCourseInCard
                          ? "به سبد خرید اضافه شده "
                          : " افزودن به سبد خرید"}
                  </span>
                </Button>
              )}

              <div className="mt-5 space-y-3 text-sm text-stone-600">
                <div className="flex items-center gap-2">
                  <PiCheckCircleBold className="text-green-600" size={18} />
                  <span>دسترسی مادام‌العمر به دوره</span>
                </div>
                <div className="flex items-center gap-2">
                  <PiChatsCircleBold className="text-green-600" size={18} />
                  <span>پشتیبانی تیکتی</span>
                </div>
                <div className="flex items-center gap-2">
                  <PiCodeBold className="text-green-600" size={18} />
                  <span>گواهی پایان دوره</span>
                </div>
              </div>
            </div>
          </div>

          {/* info card زیر باکس خرید */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <InfoCardRows totalDuration={totalDuration} course={course} />
          </div>
        </div>
      </div>

      {/* sticky buy bar - فقط موبایل و تبلت */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3 p-4 md:max-w-2xl">
          {hasPurcheased ? (
            <div className=" w-full rounded-md border border-green-600 bg-green-100 flex justify-between items-center h-15">
              <div className="  text-green-600 flex gap-1.5 items-center mr-1">
                <PiCheckCircleBold className="text-green-600" size={25} />
                <span>شما در این دوره ثبت نام کرده اید</span>
              </div>
              <div>
                <button className="bg-green-600 px-2 ml-1 py-1 text-stone-50 rounded-2xl">
                  شروع یادگیری
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full ">
              <Button
                onClick={() => addCourseHandler(course)}
                disabled={isCourseInCard}
                className=" disabled:bg-gray-800 rounded-2xl text-sm py-5 px-5 font-bold"
              >
                <PiShoppingCartBold size={22} />
                <span>
                  {loading
                    ? "درحال پردازش..."
                    : isFree
                      ? "ثبت نام رایگان دوره"
                      : isCourseInCard
                        ? "به سبد خرید اضافه شده "
                        : " افزودن به سبد خرید"}
                </span>
              </Button>

              {!course.isFree && (
                <div className="text-left">
                  {course.discountPrice ? (
                    <>
                      <div className="text-xl font-black text-green-600">
                        {course.discountPrice.toLocaleString("fa-IR")}{" "}
                        <span className="text-sm">تومان</span>
                      </div>
                      <div className="text-sm text-stone-500 line-through">
                        {Number(course.price).toLocaleString("fa-IR")}
                      </div>
                    </>
                  ) : (
                    <div className="text-xl font-black text-green-600">
                      {course.price.toLocaleString("fa-IR")}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Chapters course={course} hasPurcheased={hasPurcheased} />
    </section>
  );
}

export default CourseInfo;

function InfoCardRows({ course, totalDuration }) {
  const rows = [
    {
      icon: PiCheckCircleBold,
      label: "وضعیت دوره",
      value: "تکمیل شده",
      valueClass: "text-green-600",
    },
    {
      icon: PiChartBarBold,
      label: "سطح دوره",
      value:
        course.level === "beginner"
          ? "مبتدی"
          : course.level === "intermediate"
            ? "متوسط"
            : "پیشرفته",
    },
    { icon: PiClockBold, label: "مدت زمان", value: totalDuration },
    {
      icon: PiPlayCircleBold,
      label: "تعداد جلسات",
      value: `${course.lessonCount} جلسه`,
    },
    { icon: PiChatsCircleBold, label: "نوع پشتیبانی", value: "تیکتی" },
    { icon: PiCodeBold, label: "پیش‌نیاز", value: "ندارد" },
    { icon: PiGlobeBold, label: "زبان", value: "فارسی" },
    { icon: PiCalendarBold, label: "آخرین بروزرسانی", value: "خرداد ۱۴۰۳" },
  ];

  return (
    <>
      {rows.map((row, i) => (
        <div key={row.label}>
          <div className="flex items-center justify-between py-3 first:pt-0">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-50 p-3">
                <row.icon className="text-violet-600" size={22} />
              </div>
              <span className="font-medium">{row.label}</span>
            </div>
            <span className={`font-bold ${row.valueClass ?? ""}`}>
              {row.value}
            </span>
          </div>
          {i < rows.length - 1 && <div className="h-px bg-stone-100" />}
        </div>
      ))}
    </>
  );
}
