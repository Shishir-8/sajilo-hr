"use client"
import React, { useState } from "react";
import { Bell, LogOut, Menu } from "lucide-react";
import { Button } from "../../ui/button";
import CustomCircle from "./custom-circle";
import UserCard from "./user-card";
import LogoutModal from "../modal/logout-modal";
import { useAuthStore } from "@/store/auth-store";

const AdminHeader = () => {
  const [openLogoutModal, setOpenLogoutModal] = useState<boolean>(false);
  const {user} = useAuthStore();
  return (
    <div className="h-18 flex px-6 items-center justify-between border-b border-gray-300 bg-white">
      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">
        <Button className="border border-indigo-500" variant="outline">
          <Menu className="text-indigo-500" />
        </Button>

        <h1 className="text-2xl font-bold capitalize">Welcome, {user}</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        <CustomCircle icon={Bell} />
        <CustomCircle onClick={() => setOpenLogoutModal(true)}  icon={LogOut} />
        <LogoutModal open={openLogoutModal} onOpenChange={setOpenLogoutModal} />
        <UserCard/>
      </div>
    </div>
  );
};

export default AdminHeader;
