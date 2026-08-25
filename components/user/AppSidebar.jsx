import Link from "next/link";
import { FaUser, FaComments } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";
import { HiOutlineCube } from "react-icons/hi2";
import { FiLogOut } from "react-icons/fi";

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
        <p className="text-2xl border-b-2 pb-3.5 border-stone-400">کیارش ک.م</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <Items icon={<FaUser />} path="/profile">
              پروفایل من
            </Items>
            <Items icon={<SiCoursera />} path="/profile/courses">
              دوره های من
            </Items>
            <Items icon={<HiOutlineCube />} path="/profile/licenses">
              لایسنس ها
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
