import { sidebarMenu } from "@/constant/sidebar-data";

export const getSidebarMenu = (role: string) => {
  return sidebarMenu.filter((item) =>
    item.access.includes(role)
  );
};