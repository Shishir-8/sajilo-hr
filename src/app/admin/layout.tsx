"use client"
import AdminHeader from "@/components/common/admin-header/admin-header";
import AdminSidebar from "@/components/common/sidebar/admin-sidebar";
import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useAuthStore } from "@/store/auth-store";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const {isAuthenticated} = useAuthStore();

    if(!isAuthenticated){
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <p className="text-xl">Please login to access the dashboard.</p>
                <Button className="ml-4" onClick={() => window.location.href = "/login"}>
                    Go to Login
                </Button>
            </div>
        )
    }
  return (
    <SidebarProvider>
      <AdminSidebar />

      {/* ✅ IMPORTANT */}
      <SidebarInset className="min-w-0">
        <AdminHeader />

        <div className="flex flex-1 min-w-0 flex-col gap-4 p-4 bg-secondary">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;