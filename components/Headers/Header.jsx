"use client";
import { FiShoppingCart } from "react-icons/fi";
import Image from "next/image";
import SheetH from "./SheetH";
import LgSheet from "./LgSheet";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import UsrIcon from "./UsrIcon";
import { useCart } from "@/context/cartContext";

function Header() {
  const [user, setUser] = useState(null);
  const { cartCount } = useCart();

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axios.get("/api/auth/me", { withCredentials: true });
        if (res.data.success) {
          setUser(res.data.user);
        }
      } catch (error) {
        // کاربر لاگین نیست یا توکن معتبر نیست؛ یوزر رو null نگه می‌داریم
        setUser(null);
      }
    };
    getUser();
  }, []);
  return (
    <div className="flex justify-between to-0 items-center lg:py-4 px-5 border-b border-stone-200 bg-stone-100">
      <div className="w-1/3 flex justify-start order-1 lg:order-2 lg:w-2/4 lg:justify-center">
        <div className="lg:hidden">
          <SheetH />
        </div>
        <div className="hidden lg:block">
          <LgSheet />
        </div>
      </div>
      <div className="w-1/3 flex justify-center order-2 lg:order-1 lg:justify-start lg:w-1/4">
        <Link href="/">
          <Image
            loading="eager"
            src="/image/LOGO.png"
            height={60}
            width={60}
            alt="LogoSite"
            className="w-16 h-15 lg:w-22 lg:h-20"
          />
        </Link>
      </div>
      <div className="w-1/3 flex justify-end order-3 lg:w-1/4 items-center gap-4">
        <span className="border flex items-center rounded-md border-stone-500 text-sm lg:text-base lg:h-10 ">
          <span className="lg:hidden">
            {user ? (
              <UsrIcon />
            ) : (
              <Link className="px-3.5" href="/auth">
                ورود
              </Link>
            )}
          </span>

          <span className="hidden lg:inline">
            {user ? (
              <UsrIcon />
            ) : (
              <Link className="px-3.5" href="/auth">
                ورود | ثبت نام
              </Link>
            )}
          </span>
        </span>
        <Link
          href="/cart"
          className="border border-stone-400 p-1.5 rounded-md  relative"
        >
          <FiShoppingCart size={25} />
          {cartCount === 0 ? (
            ""
          ) : (
            <span className=" absolute -top-2 -right-2 bg-stone-700 w-5 h-5 text-center rounded-full text-stone-50">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}

export default Header;
