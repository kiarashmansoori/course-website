"use client";
import Image from "next/image";
import { MdOutlineLock } from "react-icons/md";
import { TbLoader2 } from "react-icons/tb";
import { IoIosArrowRoundBack } from "react-icons/io";
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from "react";

function SendPhone({ phone, setPhone, setIsCodeSent }) {
  const [isLoading, setIsLoading] = useState(false);

  const validatePhone = (phone) => /^09\d{9}$/.test(phone);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post("/api/auth/sms/send", { phone });

      if (res.data.success) {
        toast.success("کد تایید با موفقیت ارسال شد");
        setIsCodeSent((s) => !s);
      } else {
        toast.error("خطا در ارسال کد تایید");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-xs rounded-2xl border border-stone-700 bg-stone-900 px-6 py-2.5 text-stone-100">
      <div className="flex justify-center mb-2.5">
        <Image
          src="/image/logo-light.png"
          alt="logoImage"
          width={110}
          height={110}
          priority
        />
      </div>

      <div className="flex flex-col items-center justify-center">
        <h1 className="space-x-4 font-[Vazir] text-3xl text-stone-300">
          <span>ورود</span>
          <span>|</span>
          <span className="text-stone-100">ثبت نام</span>
        </h1>

        <h3 className="mt-4 text-center text-stone-400">
          <span className="block">لطفا شماره موبايل خود را وارد كنيد</span>
          <span>تاكد تاييد برايتان ارسال شود.</span>
        </h3>
      </div>

      <form
        onSubmit={(e) => handleSendOtp(e)}
        className="mt-9 flex flex-col gap-2 text-left"
      >
        <label htmlFor="phone" className="text-md text-stone-300">
          شماره موبایل
        </label>

        <input
          autoComplete="off"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          dir="ltr"
          placeholder="09126692561"
          className="rounded-md border border-stone-700 bg-stone-800 p-2.5 text-white placeholder:text-stone-500 outline-none focus:border-stone-400 focus:ring-0"
          type="tel"
          id="phone"
        />

        <button
          disabled={!validatePhone(phone)}
          className={`${
            validatePhone(phone)
              ? "bg-stone-200 text-stone-900 shadow-md shadow-stone-800 hover:bg-stone-300"
              : "bg-stone-600 text-stone-300"
          } mt-4 cursor-pointer rounded-xl py-2 text-lg font-[VazirM] disabled:cursor-not-allowed`}
        >
          {isLoading ? (
            <span className="text-center">
              <TbLoader2 className="inline animate-spin" />
            </span>
          ) : (
            <span>
              دریافت کد تایید
              <IoIosArrowRoundBack className="inline" size={25} />
            </span>
          )}
        </button>
      </form>

      <div className="my-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-stone-700"></div>
        <span className="text-lg font-medium text-stone-400">قوانین</span>
        <div className="h-px flex-1 bg-stone-700"></div>
      </div>

      <div className="text-xs text-stone-400">
        با ادامه دادن
        <span className="text-stone-200"> قوانین </span>و
        <span className="text-stone-200"> حریم خصوصی </span>
        را می‌پذیرید.
        <MdOutlineLock className="inline" size={15} />
      </div>
    </div>
  );
}

export default SendPhone;
