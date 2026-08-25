"use client";
import AppSidebar from "@/components/user/AppSidebar";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";
function MyTrigger() {
  const { toggleSidebar } = useSidebar();

  return (
    <button onClick={toggleSidebar}>
      <GiHamburgerMenu size={26} />
    </button>
  );
}

function UserLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <header className="md:hidden">
          <MyTrigger />
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default UserLayout;
