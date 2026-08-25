"use client";
import { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { TbLoader2 } from "react-icons/tb";
import InputOtp from "./features/InputOtp";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function AceptPhone({ setIsCodeSent, phone, isCodeSent }) {
  const { setUser } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(120);
  const router = useRouter();

  const otpCompelete = otp.every((input) => input != "");

  const handleResendOtp = async () => {
    try {
      const res = await axios.post("/api/auth/sms/send", { phone });

      if (res.data.success) {
        toast.success("کد تایید مجدد ارسال شد");
        setOtp(["", "", "", "", ""]);
        setTimer(120);
      } else {
        toast.error("خطا در ارسال کد تایید");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/sms/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ phone, otpCode }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("ورود با موفقیت");
        setUser(data.user);
        router.refresh();
        router.push(data.redirectTo);
      } else {
        if (data.status == 401) {
          toast.error("کد تایید معتبر نمیباشد");
        } else if (data.status == 410) {
          toast.error("کد تایید منقضی شده");
        } else {
          toast.error("خطا در ورود");
        }
      }

      setIsLoading(false);
    } catch (error) {
      toast.error("خطای سرور . لطفا بعدا تلاش کنید");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let interval;

    if (isCodeSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((time) => time - 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [timer, isCodeSent]);

  const isResendDisable = timer > 0;

  return (
    <div className="w-xs rounded-2xl border border-stone-700 bg-stone-900 p-6 text-stone-100">
      <h2 className="text-center text-2xl">kiarash_Co</h2>

      <div className="mt-2 mb-2 text-left">
        <span
          className="cursor-pointer rounded-md border border-stone-400 px-1 transition hover:bg-stone-800"
          onClick={() => {
            setIsCodeSent((s) => !s);
            setOtp(["", "", "", "", ""]);
            setTimer(120);
          }}
        >
          <FaArrowLeft className="inline" size={13} />
        </span>
      </div>

      <p className="text-xs text-stone-400">
        کد تایید برای شماره {phone} ارسال شد
      </p>

      <div>
        <p className="mt-4">کد تایید را وارد کنید</p>

        <form
          onSubmit={handleVerifyOtp}
          className="mt-3.5 grid grid-cols-5 gap-2"
          dir="ltr"
        >
          <InputOtp otp={otp} setOtp={setOtp} />

          <button
            disabled={!otpCompelete}
            className={`${
              otpCompelete
                ? "bg-stone-200 text-stone-900 shadow-md shadow-stone-800 hover:bg-stone-300"
                : "bg-stone-600 text-stone-300"
            } col-span-5 mt-4 cursor-pointer rounded-xl py-2 text-lg font-[VazirM] disabled:cursor-not-allowed`}
          >
            {isLoading ? (
              <span>
                <TbLoader2 className="inline animate-spin" size={25} />
              </span>
            ) : (
              "تایید و ورود"
            )}
          </button>
        </form>

        {timer > 0 ? (
          <p className="mt-4 text-center text-[10px] text-stone-400">
            ارسال مجدد کد تا {timer} ثانیه دیگر
          </p>
        ) : (
          <p
            onClick={handleResendOtp}
            disabled={isResendDisable}
            className="mt-4 cursor-pointer text-center text-[10px] text-stone-300 transition hover:text-stone-100"
          >
            دریافت مجدد کد تایید
          </p>
        )}
      </div>
    </div>
  );
}

export default AceptPhone;
