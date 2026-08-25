"use client";
import AppSidebar from "@/components/admin/AppSidebar";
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

function layoutAdmin({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <header className="md:hidden p-2">
          <MyTrigger />
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default layoutAdmin;
