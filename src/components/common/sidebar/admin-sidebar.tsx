import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
} from "../../ui/sidebar";
import { Home, Users, ClipboardList, Wallet } from "lucide-react";
import Link from "next/link";
import { getSidebarMenu } from "@/lib/sidebar-permissions";
import { useAuthStore } from "@/store/auth-store";

const AdminSidebar = () => {

    const {role} = useAuthStore();
    const menu = getSidebarMenu(role ?? "employee");
    

  return (
    <Sidebar>
      {/* HEADER */}
      <SidebarHeader>
        <div className="text-indigo-500 text-4xl font-bold flex items-center justify-center p-3">
          Sajilo-HR
        </div>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <SidebarMenu className="space-y-1 p-2">
          {menu.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton 
                asChild
                className="
                  flex h-10 items-center gap-3 px-3 py-2.5 rounded-md
                  text-base transition-all hover:bg-gray-100
                "
              >
                <Link href={item.url}>
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {/* RAIL */}
      <SidebarRail />
    </Sidebar>
  );
};

export default AdminSidebar;