"use client";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaUser, FaRegHeart } from "react-icons/fa";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";
import { TbLogout } from "react-icons/tb";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

function UsrIcon() {
  const { logout } = useAuth();

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            <FaUser />
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div className="w-56">
              <Items title="پروفایل" icon={<FaRegCircleUser />} />
              <Items title="دوره های من" icon={<FaRegHeart />} />
              <Items title="لایسنس های من" icon={<HiOutlineSquare3Stack3D />} />
              <Items
                onclick={logout}
                title="خروج از حساب کاربری"
                icon={<TbLogout />}
              />
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
function Items({ title, icon, onclick, to = "#" }) {
  return (
    <Link
      href={to}
      onClick={onclick}
      className="flex p-2 items-center cursor-pointer justify-between hover:bg-stone-100"
    >
      <span className="flex items-center gap-3">
        {icon}
        {title}
      </span>
      <span>
        <IoIosArrowBack />
      </span>
    </Link>
  );
}
export default UsrIcon;
