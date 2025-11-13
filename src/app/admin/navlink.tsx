import { SideNavItem } from "@/types/User";
import {
  IconBuildingCommunity,
  IconHome,
  IconLogin,
  IconMoneybag,
  IconUser,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    icon: <IconHome size={25} />,
    title: "Dashboard",
    path: "/admin/dashboard",
  },
  {
    title: "Admissions",
    path: "#",
    submenu: true,
    icon: <IconLogin size={25} />,
    subMenuItems: [
      {
        title: "Add Student",
        path: "/admin/admissions/add-student",
        icon: <IconUser size={25} />,
      },
      {
        title: "Add Faculty",
        path: "/admin/admissions/add-faculty",
        icon: <IconUser size={25} />,
      },
    ],
  },
  {
    icon: <IconBuildingCommunity size={25} />,
    title: "Exam Department",
    path: "/admin/exam-department",
  },
  // {
  //   icon: <IconMoneybag size={25} />,
  //   title: "Fees Department",
  //   path: "/admin/fees-department",
  // },
];
