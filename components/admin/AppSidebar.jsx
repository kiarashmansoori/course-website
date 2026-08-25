import Link from "next/link";
import { MdDashboard, MdCategory } from "react-icons/md";
import { FaUsers, FaComments, FaShoppingCart } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";
import { FiLogOut } from "react-icons/fi";
import { IoIosAddCircle } from "react-icons/io";
import { IoSettingsSharp } from "react-icons/io5";
import { TbDiscountFilled } from "react-icons/tb";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function AppSidebar() {
  const { logout } = useAuth();
  return (
    <Sidebar side="right">
      <SidebarHeader>
        <Link href="/">
          <p className="text-2xl border-b-2 pb-3.5 border-stone-400">
            کیارش ک.م
          </p>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <Items icon={<MdDashboard />} path="/admin/dashboard">
              داشبورد
            </Items>
            <Items icon={<FaUsers />} path="/admin/users">
              کاربران
            </Items>
            <Items icon={<FaComments />} path="/admin/comments">
              کامنت ها
            </Items>
            <Items icon={<SiCoursera />} path="/admin/courses">
              دوره ها
            </Items>
            <Items icon={<IoIosAddCircle />} path="/admin/courses/add">
              اضافه کردن دوره
            </Items>
            <Items icon={<MdCategory />} path="/admin/categories">
              دسته بندی ها
            </Items>
            <Items icon={<FaShoppingCart />} path="/admin/orders">
              سفارش ها
            </Items>
            <Items icon={<TbDiscountFilled />} path="/admin/discounts">
              تخفیف ها
            </Items>
            <Items icon={<IoSettingsSharp />} path="/admin/settings">
              تنظیمات
            </Items>
            <Items onclick={logout} icon={<FiLogOut />}>
              خروج
            </Items>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
function Items({ icon, children, path = "", onclick }) {
  const pathName = usePathname();
  return (
    <SidebarMenuItem className="pb-2.5">
      <Link href={path} className="flex items-center gap-2">
        <SidebarMenuButton
          onClick={onclick}
          isActive={pathName === path}
          className="text-md cursor-pointer"
        >
          <span>{icon}</span>
          <span>{children}</span>
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  );
}
export default AppSidebar;
