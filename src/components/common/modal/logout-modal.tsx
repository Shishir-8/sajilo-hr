"use client"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Spinner } from "../../ui/spinner";
import { useState } from "react";
import { useAuthStore } from "@/store/auth-store";
import { logoutUser } from "@/services/auth-service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type LogoutProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const LogoutModal = ({ open, onOpenChange }: LogoutProps) => {

  const [loading, setLoading] = useState<boolean>(false);
  const { clearAuth } = useAuthStore();
  const router = useRouter();
  

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logoutUser();
      clearAuth();
      toast.success("Logout succesfully");
      router.push("/login");
    } catch (error: any) {
      console.log(error);
      toast.error(error?.message || "Failed to logout");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={()=> onOpenChange(false)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Logout</DialogTitle>
          <DialogDescription>Are you sure want to logout?</DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button onClick={handleLogout} className="bg-red-500 hover:bg-red-600" type="submit">
            {loading ? <Spinner /> : "Logout"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LogoutModal;