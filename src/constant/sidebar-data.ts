import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  FileText,
  Wallet,
} from "lucide-react";

export const sidebarMenu = [
  {
    label: "Dashboard",
    url: "/admin/dashboard",
    icon: LayoutDashboard,
    access: ["admin", "employee"],
  },
  {
    label: "Employees",
    url: "/admin/employees",
    icon: Users,
    access: ["admin"],
  },
  {
    label: "Attendance",
    url: "/attendance",
    icon: CalendarCheck,
    access: ["admin", "employee"],
  },
  {
    label: "Leaves",
    url: "/leaves",
    icon: FileText,
    access: ["admin", "employee"],
  },
  {
    label: "Payroll",
    url: "/payroll",
    icon: Wallet,
    access: ["admin"],
  },
];