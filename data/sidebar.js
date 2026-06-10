import {
  ChartNoAxesCombined, Users, School, Globe, Award, Calendar, Printer,
  Brain, BookOpen, Receipt, CheckSquare, Download, BarChart, UserCog,
  Shield, Key, Settings, GraduationCap, Bell, PieChart, File
} from "lucide-react";

const data = {
  teams: [
    {
      name: "Edu Management",
      logo: GraduationCap,
      plan: "by Mahbub",
    },
    {
      name: "about me",
      logo: GraduationCap,
    },
  ],

  navMain: [
    {
      title: "Dashboard",
      url: 'main.dashboard',
      icon: 'ChartNoAxesCombined',
      color: '#ec4899',
      items: [],
    },
    {
      title: "Dashboard Menu",
      url: 'main.menu.index',
      icon: 'ChartNoAxesCombined',
      color: '#ec4899',
      items: [],
    },
    {
      title: "Institutes",
      url: "#",
      icon: 'School',
      color: '#f97316',
      items: [
        { title: "Institute List", url: 'main.inst.index' },
        { title: "Menu-Permission", url: 'main.inst.menu-permission' },
        { title: "Default Menu-Permission", url: 'main.inst.default-menu-permission' },
      ],
    },
    {
      title: "Chrome Extension",
      url: "#",
      icon: 'School',
      color: '#f97316',
      items: [
        { title: "Script Mapping", url: 'main.extension.map' },
      ],
    },
  ],

  projects: [
    
  ],

  footerItems: [
    { label: "Notifications", icon: Bell },
    { label: "Upgrade to Pro", icon: PieChart },
  ],
};

export { data };